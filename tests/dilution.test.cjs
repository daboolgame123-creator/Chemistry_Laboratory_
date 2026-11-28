"use strict";
const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const test = require("node:test");

test("dilution conserves solute, lowers concentration and rejects additions beyond capacity", () => {
  const app = readFileSync(join(__dirname, "../app.js"), "utf8");
  const start = app.indexOf('const dilutionStock =');
  assert.ok(start >= 0);
  class Element {
    constructor() {
      this.handlers = {};
      this.style = {setProperty(name, value) {this[name] = value;}};
    }
    addEventListener(event, fn) {this.handlers[event] = fn;}
  }
  const nodes = new Map();
  const $ = id => {
    if (!nodes.has(id)) nodes.set(id, new Element());
    return nodes.get(id);
  };
  const stock = $("#dilutionStock");
  const [small, big] = [5, 25].map(value => Object.assign(new Element(), {dataset:{dilutionWater:String(value)}}));
  stock.value = "0.2";
  const end = app.indexOf("\nrenderDilution();", start);
  assert.ok(end > start);
  new Function("$", "$$", app.slice(start, end) + "\nrenderDilution();")($, () => [small,big]);
  const text = name => $("#dilution" + name).textContent;
  const set = value => {stock.value = String(value); stock.handlers.change();};
  for (const concentration of [0.1, 0.2, 0.4]) {
    set(concentration);
    let previousTint = Infinity;
    for (let water = 0; water <= 75; water += 5) {
      const volume = 25 + water;
      assert.equal(text("Volume"), volume + " mL");
      assert.equal(text("Water"), water + " mL");
      assert.equal(text("Solute"), (concentration * 0.025 * 1000).toFixed(2) + " mmol");
      const expected = concentration * 25 / volume;
      assert.ok(Math.abs(parseFloat(text("Concentration"))-expected) <= 0.000050001);
      assert.equal(text("Concentration").split(" ")[1],"mol/L");
      assert.equal(small.disabled, volume + 5 > 100);
      assert.equal(big.disabled, volume + 25 > 100);
      assert.equal($("#dilutionFluid").style.height, volume + "%");
      assert.ok($("#dilutionFluid").style["--dilution-tint"] < previousTint);
      previousTint = $("#dilutionFluid").style["--dilution-tint"];
      small.handlers.click(); // includes rejection at the limit
    }
    big.handlers.click();
    assert.equal(text("Volume"), "100 mL");
    $("#resetDilution").handlers.click();
    assert.equal(text("Volume"), "25 mL");
    big.handlers.click();
    assert.equal(text("Concentration"), (concentration / 2).toFixed(4) + " mol/L");
  }
  set(0.2);
  assert.equal(text("Volume"), "25 mL");
  assert.equal(text("Solute"), "5.00 mmol");
  for (let i=0;i<11;i++) small.handlers.click();
  assert.equal(text("Volume"), "80 mL");
  assert.equal(big.disabled, true);
  big.handlers.click();
  assert.equal(text("Volume"), "80 mL", "reject an entire oversized addition, not part of it");
});
