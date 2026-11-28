"use strict";
const assert = require("node:assert/strict");
const test = require("node:test");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const code = readFileSync(join(__dirname,"../app.js"),"utf8")
  .split("// BEGIN coordination model\n")[1].split("// END coordination model")[0];
const model = new Function(code+"\nreturn coordinationModel;")();

test("platinum preserves formula and site count while changing cis/trans relation", () => {
  for (const site of [1,2,3]) {
    const m = model("platinum",site);
    assert.equal(m.formula,"[Pt(NH₃)₂Cl₂]");
    assert.equal(m.ligands.length,4);
    assert.deepEqual(m.ligands.filter(l=>l.label==="Cl").map(l=>l.sites[0]),[0,site]);
    assert.equal(m.angle,site===2?180:90);
    assert.match(m.arrangement,site===2?/trans/:/cis/);
  }
  for (const invalid of [0,4,NaN,"2",null]) assert.equal(model("platinum",invalid),null);
  assert.equal(model("invalid",1),null);
});

test("chelation changes ligand count, not six octahedral donor sites", () => {
  for (const [name,count,width] of [["cobalt-ammine",6,1],["cobalt-en",3,2]]) {
    const m = model(name,1);
    assert.equal(m.ligands.length,count);
    for (const ligand of m.ligands) {
      assert.equal(ligand.sites.length,width);
      if (width===2) assert.notEqual(ligand.sites[0]>>1,ligand.sites[1]>>1,"chelate endpoints must be adjacent");
    }
    assert.deepEqual(m.ligands.flatMap(l=>l.sites).sort((a,b)=>a-b),[0,1,2,3,4,5]);
    assert.equal(m.angle,null);
  }
});

const formationCode = readFileSync(join(__dirname,"../app.js"),"utf8")
  .split("// BEGIN complex formation model\n")[1].split("// END complex formation model")[0];
const formation = new Function(formationCode+"\nreturn complexFormationModel;")();
const closeEnough = (seen,expected,tolerance=1e-12) => assert.ok(Math.abs(seen-expected)<=tolerance,seen+" vs "+expected);

test("zero-ligand control produces no complex, absorbance or loss of transmission",()=>{
  const state = formation(0);
  assert.equal(state.bound,0);
  assert.equal(state.freeMetal,1);
  assert.equal(state.freeLigand,0);
  assert.equal(state.absorbance,0);
  assert.equal(state.transmitted,100);
});

test("formation obeys both balances, concentration equilibrium and Beer–Lambert throughout its range",()=>{
  let previous = formation(0);
  for(let i=1;i<=200;i++){
    const state = formation(i/100);
    assert.ok(state.bound>previous.bound && state.bound<Math.min(state.ligandTotal,state.metalTotal));
    assert.ok(state.transmitted<previous.transmitted);
    closeEnough(state.bound+state.freeMetal,state.metalTotal);
    closeEnough(state.bound+state.freeLigand,state.ligandTotal);
    closeEnough(state.bound/(state.freeMetal*state.freeLigand),2);
    closeEnough(state.absorbance,state.bound*state.epsilon*state.path);
    closeEnough(state.transmitted,100*10**(-state.absorbance));
    previous=state;
  }
  closeEnough(formation(1).bound,.5);
  assert.ok(formation(2).absorbance<2*formation(1).absorbance);
});

test("invalid or unsupported ligand inputs are not silently calibrated",()=>{
  for(const bad of [null,undefined,"0.5",-0.1,2.1,NaN,Infinity])assert.equal(formation(bad),null);
});
