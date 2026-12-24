const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict");
const code=fs.readFileSync("script.js","utf8");
function create(initial={}){
 const values={};const storage={getItem:()=>JSON.stringify(initial),setItem:(_k,v)=>values.cart=JSON.parse(v)};
 const ctx=vm.createContext({document:{querySelector:()=>null,querySelectorAll:()=>[]},localStorage:storage,console,location:{search:""},window:{}});
 vm.runInContext(code,ctx);return {ctx,values};
}
const {ctx,values}=create();
function run(s){return vm.runInContext(s,ctx);}
assert.equal(run("cartTotals().total"),0);
run("setQuantity('500g',1)");assert.equal(run("cartTotals().total"),319);
run("setQuantity('1kg',2)");assert.equal(run("cartTotals().total"),1317);
run("setQuantity('500g',0)");assert.equal(run("cartTotals().total"),1048);
run("setQuantity('2kg',30)");assert.equal(run("cart['2kg']"),20);
run("setQuantity('bad',7)");assert.equal(run("Object.hasOwn(cart,'bad')"),false);
assert.equal(values.cart['1kg'],2);
run("setQuantity('1kg',0);setQuantity('2kg',0)");assert.equal(run("cartTotals().total"),0);
assert.equal(run("cleanCart({'500g':-1,'1kg':2,'2kg':21,'weird':3})['2kg']"),20);
console.log("PASS cart quantities, pack prices, single delivery charge, cart persistence, invalid product rejection and empty cart");
