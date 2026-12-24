const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync('script.js','utf8');
function test(pack,price){
  function el(value=''){return {value,hidden:false,textContent:'',listeners:{},addEventListener(n,fn){this.listeners[n]=fn;},querySelectorAll(){return [this.input||={disabled:false}];},reportValidity(){return true;}}}
  const nodes={'#product-select':el(''),'#quantity':el('1'),'#payment-select':el(''),'#payment-fields':el(),'#subtotal':el(),'#total':el(),'#order-form':el(),'#form-feedback':el()};
  const doc={querySelector:s=>nodes[s]||null};
  vm.runInNewContext(script,{document:doc,location:{search:'?product='+pack},URLSearchParams,window:{matchMedia:()=>({matches:true})}});
  assert.equal(nodes['#product-select'].value,pack);
  const money=n=>'৳'+n.toLocaleString('en-BD');
  assert.equal(nodes['#total'].textContent,money(price+50));
  nodes['#quantity'].value='2';nodes['#quantity'].listeners.input();
  assert.equal(nodes['#total'].textContent,money(price*2+50));
  nodes['#payment-select'].value='bkash';nodes['#payment-select'].listeners.change();assert.equal(nodes['#payment-fields'].hidden,false);
  nodes['#payment-select'].value='cod';nodes['#payment-select'].listeners.change();assert.equal(nodes['#payment-fields'].hidden,true);
  let prevented=false;nodes['#order-form'].listeners.submit({preventDefault(){prevented=true;},currentTarget:nodes['#order-form']});
  assert.ok(prevented);assert.ok(nodes['#form-feedback'].textContent.includes('কোনো অর্ডার পাঠানো হয়নি'));
}
for(const [k,v] of [['500g',269],['1kg',499],['2kg',949]])test(k,v);
console.log('PASS: all three pack prices, quantity, delivery fee, payment-field toggles, preview-only no-network submission');
