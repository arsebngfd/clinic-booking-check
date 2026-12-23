'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
const src=html.slice(html.indexOf('function calculate('),html.indexOf('const box=document.'));
const calc=vm.runInNewContext(src+';calculate',Object.create(null),{timeout:1000});
const defaults=[20, 14, 4];
const cases=[[[], 0, 2], [[], 1, 70], [[0, 0, 0], 1, "Нет диалогов"], [[1, 1, 1], -1, "Категории"], [[9, 0, 9], 2, 9]];
for (const [v,index,expected] of cases){
 const result=calc(v.length?v:defaults);
 if(index<0){assert.equal(typeof result,'string');assert.ok(result.startsWith(expected));continue}
 const actual=result[index][1];
 if(typeof expected==='number')assert.ok(Math.abs(actual-expected)<0.0001,actual+' vs '+expected);
 else assert.equal(actual,expected);
}
assert.equal(typeof calc([]),'string');
assert.equal(typeof calc(defaults.map(()=>NaN)),'string');
console.log(cases.length+2,'OK');
