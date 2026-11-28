"use strict";
const assert = require("node:assert/strict");
const test = require("node:test");
const {readFileSync} = require("node:fs");
const {join} = require("node:path");
const source = readFileSync(join(__dirname,"..","app.js"),"utf8").split("// BEGIN spectral calibration\n")[1].split("// END spectral calibration math")[0];
const {fitSpectralCalibration:fit,estimateSpectralConcentration:estimate,compareSpectralSensitivity:compare} =
  new Function(source+"\nreturn {fitSpectralCalibration,estimateSpectralConcentration,compareSpectralSensitivity};")();
const near = (actual, expected) => assert.ok(Math.abs(actual-expected)<1e-12, actual+" vs "+expected);
const standards = (c, slope = .05, intercept = 0) => c.map(x=>({c:x,a:slope*x+intercept}));

test("linear calibration uses slope and nonzero intercept", () => {
  const line = fit(standards([17,2,8,14],.08,.01));
  near(line.slope,.08);
  near(line.intercept,.01);
  near(estimate(line,.914),11.3);
  assert.equal(line.min,2);
  assert.equal(line.max,17);
});

test("requires distinct positive standards and a meaningful fit", () => {
  for (const points of [[],standards([2,5]),standards([2,2,5]),standards([0,2,5]),standards([2,5,8],0),
    standards([2,5,8],-.01,.5),[{c:2,a:-.1},{c:5,a:.25},{c:8,a:.4}],standards([2,5,Infinity]),standards([2,5,NaN])]) {
    assert.equal(fit(points),null);
  }
  assert.equal(estimate(null,.5),null);
});

test("all three-standard combinations reject extrapolation and include interval boundaries", () => {
  const allowed = [2,5,8,14,17,20];
  for (let i=0;i<allowed.length-2;i++) {
    for (let j=i+1;j<allowed.length-1;j++) {
      for (let k=j+1;k<allowed.length;k++) {
        const line = fit(standards([allowed[i],allowed[j],allowed[k]]));
        near(line.slope,.05);
        near(estimate(line,.05*line.min),line.min);
        near(estimate(line,.05*line.max),line.max);
        assert.equal(estimate(line,.05*line.min-.001),null);
        assert.equal(estimate(line,.05*line.max+.001),null);
        assert.equal(estimate(line,NaN),null);
        if (line.min<=11.3 && line.max>=11.3) near(estimate(line,.565),11.3);
        else assert.equal(estimate(line,.565),null);
      }
    }
  }
});

test("paired calibration is order-independent, uses both fitted slopes and reports alternate relative to reference", () => {
  const wavelengths = [500,550,570,585];
  for (const wavelength of wavelengths) {
    const factor = Math.exp(-0.5*((wavelength-525)/30)**2);
    const result = compare(standards([2,20,5,8],.05,.03),standards([8,5,20,2],.05*factor,.02));
    near(result.original.slope,.05);
    near(result.comparison.slope,.05*factor);
    near(result.relative,100*factor);
  }
});

test("comparison rejects different, duplicated, incomplete or unusable standards", () => {
  const reference = standards([5,8,14]);
  for (const alternate of [[{c:5,a:.15}], standards([5,8,5]), standards([2,5,14]), standards([5,8,14],0)]) {
    assert.equal(compare(reference,alternate),null);
  }
  assert.equal(compare(standards([5,5,14]),reference),null);
});

test("relative sensitivity may exceed 100 percent for a steeper alternate slope", () => {
  const result = compare(standards([5,8,14],.05),standards([5,8,14],.1));
  near(result.relative,200);
});
