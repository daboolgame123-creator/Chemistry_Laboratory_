"use strict";
const assert = require("node:assert/strict");
const test = require("node:test");
const {readFileSync}=require("node:fs");
const {join}=require("node:path");
const code=readFileSync(join(__dirname,"../app.js"),"utf8").split("// BEGIN experiment catalog filter\n")[1].split("// END experiment catalog filter")[0];
const filter=new Function(code+"\nreturn filterExperimentCatalog;")();
const rows=[{title:"تحليل طيفي",description:"خط معايرة",aliases:"المطياف UV Vis",category:"analysis"},
 {title:"الخلية الجلفانية",description:"أقطاب",aliases:"كيمياء كهربائية",category:"physical"}];
test("experiment catalog normalizes Arabic marks, mixed Latin and query words",()=>{
 assert.deepEqual(filter(rows,"مُطْيَاف UV",""),[rows[0]]);
 assert.deepEqual(filter(rows,"اقطاب الخليه","physical"),[rows[1]]);
 assert.deepEqual(filter(rows,"مطياف","physical"),[]);
 assert.deepEqual(filter(rows,"",""),rows);
 assert.deepEqual(filter(rows,"unknown",""),[]);
});
