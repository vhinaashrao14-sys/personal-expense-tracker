const {test}=require('node:test');const assert=require('node:assert/strict');const L=require('./logic.js');
const a={id:'a',date:'2026-01-10',description:'Allowance',category:'Other',type:'income',cents:10000};
test('money totals use integer cents',()=>assert.deepEqual(L.totals([a,{...a,type:'expense',cents:333}]),{income:10000,expense:333,balance:9667}));
test('filters combine month and type',()=>assert.equal(L.select([a], '2026-02','income').length,0));
test('reject invalid date, negative and fractional cents',()=>{assert.equal(L.valid({...a,date:'2026-02-30'}),false);assert.equal(L.valid({...a,cents:-1}),false);assert.equal(L.valid({...a,cents:1.2}),false);assert.equal(L.valid(a),true)});
test('CSV escapes quotes and formula prefixes',()=>{const s=L.csv([{...a,description:'=SUM(1,2)"'}]);assert.ok(s.includes("'=SUM(1,2)"));assert.ok(s.includes('""'));});
