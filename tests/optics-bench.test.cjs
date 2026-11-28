"use strict";
const test=require("node:test"), assert=require("node:assert/strict");
const code=require("node:fs").readFileSync(require("node:path").join(__dirname,"../app.js"),"utf8")
 .split("// BEGIN optics bench transitions\n")[1].split("// END optics bench transitions")[0];
const step=new Function(code+"\nreturn opticsTransition;")();
test("optics workflow requires closed chamber, correct cup and current reference",()=>{
 const config={wavelength:525,length:1,concentration:10};
 const next=(s,a,c=config)=>step(s,a,c,()=>.5);
 const start={open:true,cup:"empty",reference:null,sample:null};
 assert.equal(next(start,"reference"),start);
 let s=next(next(start,"sample"),"lid");
 assert.equal(next(s,"measure"),s);
 assert.equal(next(s,"blank"),s);
 s=next(next(next(next(s,"lid"),"blank"),"lid"),"reference");
 assert.deepEqual(s.reference,{wavelength:525,length:1});
 assert.equal(next(s,"measure"),s);
 s=next(next(next(s,"lid"),"sample"),"lid");
 const measured=next(s,"measure");
 assert.equal(measured.sample.a,.5);
 assert.ok(Math.abs(measured.sample.percent-31.6227766)<1e-8);
 const changedConcentration=next(measured,"settings",{...config,concentration:5});
 assert.ok(changedConcentration.reference&&!changedConcentration.sample);
 const changedLength=next(measured,"settings",{...config,length:.5});
 assert.equal(changedLength.reference,null);
 assert.equal(next(changedLength,"measure"),changedLength);
});
