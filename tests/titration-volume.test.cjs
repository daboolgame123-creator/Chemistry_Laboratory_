const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

function laboratory() {
  const nodes = new Map();
  function element(value = '') {
    return {
      value, max: '50', textContent: '', disabled: false,
      style: {setProperty() {}}, handlers: {},
      focus() {},
      setAttribute() {},
      children: [],
      append(child) { this.children.push(child); },
      replaceChildren(...children) { this.children = children; },
      addEventListener(name, handler) { this.handlers[name] = handler; }
    };
  }
  function select(id) {
    if (!nodes.has(id)) nodes.set(id, element());
    return nodes.get(id);
  }
  select('#volumeRange').value = '0';
  select('#labAcid').value = 'HCl';
  select('#labBase').value = 'Na';
  select('#labConcentration').value = '0.10';
  select('#labIndicator').value = 'blue';
  const buttons = Array.from(html.matchAll(/data-add-volume="([\d.]+)"/g), match => {
    const button = element();
    button.dataset = {addVolume: match[1]};
    return button;
  });
  const context = vm.createContext({
    $: select, $$: () => buttons, document: {createElement: () => element()},
    window: {matchMedia: () => ({matches: true})}
  });
  vm.runInContext(source.slice(source.indexOf('const labVolume ='),
    source.indexOf('const experimentSelector =')), context);
  return {select, buttons, update: context.updateLab};
}

// Charge balance including water ionization, independently of the display formula.
function referencePH(volumeMl, concentration) {
  const excess = (0.0025 - concentration * volumeMl / 1000) / ((25 + volumeMl) / 1000);
  const majorIon = (Math.abs(excess) + Math.sqrt(excess * excess + 4e-14)) / 2;
  return excess >= 0 ? -Math.log10(majorIon) : 14 + Math.log10(majorIon);
}

test('all 12,024 previously reachable settings retain reference readings and equations', () => {
  const lab = laboratory();
  let checked = 0;
  for (const acid of ['HCl', 'HBr']) {
    for (const base of ['Na', 'K']) {
      for (const concentration of [0.1, 0.2]) {
        for (const indicator of ['blue', 'pink', 'none']) {
          let previousPH = -Infinity;
          for (let step = 0; step <= 500; step++) {
            const volume = step / 10;
            lab.select('#labAcid').value = acid;
            lab.select('#labBase').value = base;
            lab.select('#labConcentration').value = String(concentration);
            lab.select('#labIndicator').value = indicator;
            lab.select('#volumeRange').value = String(volume);
            lab.update();
            const displayedPH = lab.select('#phValue').textContent;
            assert.equal(displayedPH, referencePH(volume, concentration).toFixed(2));
            assert.ok(Number(displayedPH) >= previousPH);
            previousPH = Number(displayedPH);
            assert.equal(lab.select('#labEquation').textContent,
              `${acid} + ${base}OH → ${base}${acid === 'HCl' ? 'Cl' : 'Br'} + H₂O`);
            assert.equal(lab.select('#labEquivalence').textContent,
              `التكافؤ عند ${(2.5 / concentration).toFixed(3)} mL`);
            checked++;
          }
        }
      }
    }
  }
  assert.equal(checked, 12024);
});

test('fine addition reaches light pink for both concentrations without rounding the volume', () => {
  assert.match(html, /id="volumeRange"[^>]*step="0\.001"/);
  const lab = laboratory();
  lab.select('#labIndicator').value = 'pink';
  const fine = lab.buttons.find(button => button.dataset.addVolume === '0.001');
  assert.ok(fine);
  for (const concentration of [0.1, 0.2]) {
    const equivalence = 2.5 / concentration;
    lab.select('#labConcentration').value = String(concentration);
    lab.select('#volumeRange').value = String(equivalence);
    lab.update();
    assert.equal(lab.select('#labColorValue').textContent, 'عديم اللون');
    fine.handlers.click();
    assert.equal(lab.select('#volumeValue').textContent, (equivalence + 0.001).toFixed(3));
    assert.equal(lab.select('#labColorValue').textContent, 'وردي فاتح');
    assert.equal(lab.select('#phValue').textContent,
      referencePH(equivalence + 0.001, concentration).toFixed(2));
  }
});

test('fine additions clamp at 50 mL and reset and reagent changes clear the volume', () => {
  const lab = laboratory();
  const fine = lab.buttons.find(button => button.dataset.addVolume === '0.001');
  lab.select('#volumeRange').value = '49.999';
  fine.handlers.click();
  assert.equal(lab.select('#volumeValue').textContent, '50.000');
  assert.ok(lab.buttons.every(button => button.disabled));
  fine.handlers.click();
  assert.equal(lab.select('#volumeValue').textContent, '50.000');
  lab.select('#resetLab').handlers.click();
  assert.equal(lab.select('#volumeValue').textContent, '0.000');
  assert.ok(lab.buttons.every(button => !button.disabled));
  fine.handlers.click();
  lab.select('#labConcentration').handlers.change();
  assert.equal(lab.select('#volumeValue').textContent, '0.000');
});

test('the same pH updates both indicator swatches independently of the chosen indicator', () => {
  const lab = laboratory();
  for (const chosen of ['blue', 'pink', 'none']) {
    lab.select('#labIndicator').value = chosen;
    for (const [volume, blue, pink] of [
      ['0', 'أصفر', 'عديم اللون'],
      ['25', 'أخضر', 'عديم اللون'],
      ['25.01', 'أزرق', 'وردي فاتح']
    ]) {
      lab.select('#volumeRange').value = volume;
      lab.update();
      assert.equal(lab.select('#comparisonPH').textContent, lab.select('#phValue').textContent);
      assert.equal(lab.select('#comparisonBlueName').textContent, blue);
      assert.equal(lab.select('#comparisonPinkName').textContent, pink);
      assert.ok(lab.select('#comparisonBlueSwatch').style.backgroundColor);
      assert.equal(lab.select('#labColorValue').textContent, chosen === 'blue' ? blue : chosen === 'pink' ? pink : 'عديم اللون');
    }
  }
});

test('unknown sample hides theoretical equivalence and derives estimates only from a captured reading', () => {
  const {select, update} = laboratory();
  const control = select('#labUnknownSample');
  const endpoint = select('#labMeasureEndpoint');
  const volume = select('#volumeRange');
  const read = id => select(id).textContent;
  assert.equal(read('#labEquivalence'), 'التكافؤ عند 25.000 mL');
  control.checked = true;
  control.handlers.change();
  assert.equal(read('#phValue'), '1.13');
  assert.match(read('#labSampleLabel'), /مجهولة التركيز/);
  assert.equal(select('#labEquivalence').hidden, true);
  assert.equal(read('#labEquivalence'), '');
  endpoint.handlers.click();
  assert.equal(read('#labEstimatedConcentration'), '—');
  volume.value = '20';
  update();
  endpoint.handlers.click();
  assert.equal(read('#labEstimatedConcentration'), '0.0800 mol/L');
  volume.value = '22';
  update();
  assert.equal(read('#labObservedEndpoint'), '20.000 mL');
  select('#labConcentration').value = '0.20';
  select('#labConcentration').handlers.change();
  assert.equal(read('#labEstimatedConcentration'), '—');
  volume.value = '9.2';
  update();
  assert.equal(read('#phValue'), '7.00');
  assert.notEqual(read('#titrationState'), 'نقطة التكافؤ');
  select('#labIndicator').value = 'none';
  select('#labIndicator').handlers.change();
  endpoint.handlers.click();
  assert.equal(read('#labObservedEndpoint'), '—');
  control.checked = false;
  control.handlers.change();
  assert.equal(select('#labUnknownPanel').hidden, true);
  assert.equal(read('#labEquivalence'), 'التكافؤ عند 12.500 mL');
});

test('titration series enforces capacity and compares only manually selected attempts', () => {
  const {select, update} = laboratory();
  const unknown = select('#labUnknownSample');
  unknown.checked = true;
  unknown.handlers.change();
  const read = id => select(id).textContent;
  const add = select('#labAddTrial').handlers.click;
  const capture = select('#labMeasureEndpoint').handlers.click;
  function attempt(volume) {
    select('#volumeRange').value = String(volume);
    update(); capture(); add();
  }
  add();
  assert.equal(read('#labTrialCount'), '0 / 0');
  attempt(18.401); add();
  assert.equal(read('#labTrialCount'), '1 / 1');
  assert.equal(read('#labTrialMean'), '—');
  attempt(18.601); attempt(20);
  assert.equal(read('#labTrialSpread'), '1.599 mL');
  const checkbox = select('#labTrialRows').children[2].children[3].children[0];
  checkbox.checked = false; checkbox.handlers.change();
  assert.equal(read('#labTrialCount'), '2 / 3');
  assert.equal(read('#labTrialMean'), '0.0740 mol/L');
  assert.equal(read('#labTrialSpread'), '0.200 mL');
  for (let i=0;i<5;i++) attempt(18.5);
  assert.equal(read('#labTrialCount'), '7 / 8');
  attempt(19);
  assert.equal(select('#labTrialRows').children.length, 8);
  assert.equal(select('#labAddTrial').disabled, true);
  select('#resetLab').handlers.click();
  assert.equal(read('#labTrialCount'), '7 / 8');
  select('#labClearTrials').handlers.click();
  assert.equal(read('#labTrialCount'), '0 / 0');
  assert.equal(select('#labConcentration').disabled, false);
});
