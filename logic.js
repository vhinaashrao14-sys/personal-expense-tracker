/* Pure functions shared by the browser and Node tests. Store money as cents. */
(function (root) {
  function validDate(value) { const d = new Date(value + 'T00:00:00Z'); return /^\d{4}-\d{2}-\d{2}$/.test(value) && !isNaN(d) && d.toISOString().slice(0,10) === value; }
  function valid(t) { return t && typeof t.id === 'string' && typeof t.description === 'string' && t.description.trim().length > 0 && t.description.length <= 80 && ['income','expense'].includes(t.type) && typeof t.category === 'string' && Number.isSafeInteger(t.cents) && t.cents > 0 && t.cents <= 100000000 && validDate(t.date); }
  function select(items, month, type) { return items.filter(t => (!month || t.date.startsWith(month)) && (type === 'all' || t.type === type)); }
  function totals(items) { let income=0, expense=0; for(const t of items) { if(t.type==='income') income+=t.cents; else expense+=t.cents; } return {income,expense,balance:income-expense}; }
  function cell(value) { let s=String(value); if (/^[=+@-]/.test(s)) s="'"+s; return '"'+s.replaceAll('"','""')+'"'; }
  function csv(items) { return [['Date','Description','Category','Type','Amount_RM'],...items.map(t=>[t.date,t.description,t.category,t.type,(t.cents/100).toFixed(2)])].map(row=>row.map(cell).join(',')).join('\r\n'); }
  const api={validDate,valid,select,totals,csv}; if(typeof module!=='undefined') module.exports=api; else root.Ledger=api;
})(globalThis);
