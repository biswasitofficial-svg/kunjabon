const L=window.KunjabonLocale; const say=(bn,en)=>L?.choose(bn,en)??bn;
const products=Object.freeze({
  "500g":{label:say("পাটালি গুড় · ৫০০ গ্রাম","Patali Gur · 500 g"),price:269,weight:"500 g"},
  "1kg":{label:say("পাটালি গুড় · ১ কেজি","Patali Gur · 1 kg"),price:499,weight:"1 kg"},
  "2kg":{label:say("পারিবারিক প্যাক · ২ কেজি","Family Pack · 2 kg"),price:949,weight:"2 kg"}
});
const deliveryCharge=50;
const CART_KEY="kunjabon.cart.v1";
const isProduct=key=>Object.hasOwn(products,key);
function money(value){return "৳"+Number(value).toLocaleString("en-BD");}
function cleanCart(raw){
  const result={};
  if(!raw||typeof raw!=="object")return result;
  for(const key of Object.keys(products)){
    const n=Number(raw[key]);
    if(Number.isInteger(n)&&n>0)result[key]=Math.min(20,n);
  }
  return result;
}
let cart={};
try{cart=cleanCart(JSON.parse(localStorage.getItem(CART_KEY)||"{}"));}catch{}
function persist(){try{localStorage.setItem(CART_KEY,JSON.stringify(cart));}catch{}}
function cartTotals(){const count=Object.values(cart).reduce((s,n)=>s+n,0);const subtotal=Object.entries(cart).reduce((s,[key,n])=>s+products[key].price*n,0);return {count,subtotal,total:subtotal+(count?deliveryCharge:0)};}
function setQuantity(key,qty){if(!isProduct(key))return;const n=Math.max(0,Math.min(20,Math.trunc(Number(qty)||0)));if(n)cart[key]=n;else delete cart[key];persist();renderCart();}
function setText(selector,value){const node=document.querySelector(selector);if(node)node.textContent=value;}
const checkoutForm=document.querySelector("#cart-panel");
function renderCart(){
  const {count,subtotal,total}=cartTotals();
  setText("#cart-count",String(count));
  document.querySelectorAll("[data-inbox-count]").forEach(node=>{node.textContent=String(count);node.setAttribute("aria-label",say("কার্টে "+count+" প্যাক",count+" packs in cart"));});
  document.querySelectorAll("[data-nav-count]").forEach(node=>{node.hidden=!count;node.textContent=String(count);node.closest("a")?.setAttribute("aria-label",count?say("কার্টে "+count+" প্যাক","Cart, "+count+" packs"):say("আপনার কার্ট","Your cart"));});
  setText("#subtotal",money(subtotal));
  setText("#delivery-charge",money(count?deliveryCharge:0));
  setText("#total",money(total));
  setText("#sticky-total",money(total));
  document.querySelectorAll("[data-cart-card]").forEach(card=>{
    const key=card.dataset.cartCard;
    const item=cart[key]||0;
    card.classList.toggle("selected",item>0);
    const qty=card.querySelector("[data-cart-qty]");
    if(qty)qty.textContent=String(item);
    const minus=card.querySelector("[data-minus]");if(minus)minus.disabled=item<=0;
    const plus=card.querySelector("[data-plus]");if(plus)plus.disabled=item>=20;
  });
  document.querySelectorAll(".select-product[data-product]").forEach(button=>{
    const count=cart[button.dataset.product]||0;
    button.textContent=count?say("যোগ হয়েছে ("+count+") · আরও রাখুন","Added ("+count+") · Add more"):say("কার্টে রাখুন +","Add to Cart +");
    button.setAttribute("aria-label",button.textContent+" · "+products[button.dataset.product].label);
  });
}
const cartNotice=document.querySelector("#cart-notice");
document.querySelectorAll(".select-product[data-product]").forEach(button=>{
  button.addEventListener("click",event=>{
    const key=button.dataset.product;if(!isProduct(key))return;
    event.preventDefault();setQuantity(key,(cart[key]||0)+1);
    if(cartNotice)cartNotice.textContent=products[key].label+say(" কার্টে যোগ হয়েছে।"," added to cart.");
  });
});
if(checkoutForm){
  const params=new URLSearchParams(location.search);
  const initial=params.get("product");
  if(isProduct(initial)&&!cart[initial]){
    const n=Number(params.get("quantity"));
    cart[initial]=Number.isInteger(n)&&n>=1&&n<=20?n:1;persist();
  }
  document.querySelectorAll("[data-cart-card]").forEach(card=>{
    const key=card.dataset.cartCard;
    card.querySelector("[data-plus]")?.addEventListener("click",()=>setQuantity(key,(cart[key]||0)+1));
    card.querySelector("[data-minus]")?.addEventListener("click",()=>setQuantity(key,(cart[key]||0)-1));
    card.querySelector("[data-choose-pack]")?.addEventListener("click",()=>{if(!cart[key])setQuantity(key,1);});
  });
}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
renderCart();

/* Mobile swipeable packs: center 1kg initially without scrolling the document. */
for(const track of document.querySelectorAll("[data-product-carousel]")){
  const cards=[...track.querySelectorAll(".product-card")];
  const dots=[...track.parentElement.querySelectorAll("[data-card-index]")];
  const mobile=window.matchMedia("(max-width: 700px)");
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  function leftFor(index){const a=cards[index].getBoundingClientRect(),b=track.getBoundingClientRect();return track.scrollLeft+a.left-b.left-(b.width-a.width)/2;}
  function select(index,smooth=false){if(!mobile.matches||!cards[index])return;track.scrollTo({left:leftFor(index),behavior:smooth&&!reduced.matches&&document.documentElement.dataset.motion!=="reduce"?"smooth":"auto"});dots.forEach((dot,i)=>{if(i===index)dot.setAttribute("aria-current","true");else dot.removeAttribute("aria-current");});}
  let pending=false;
  track.addEventListener("scroll",()=>{if(pending||!mobile.matches)return;pending=true;requestAnimationFrame(()=>{pending=false;let best=0,distance=Infinity;cards.forEach((card,i)=>{const d=Math.abs(leftFor(i)-track.scrollLeft);if(d<distance){best=i;distance=d;}});dots.forEach((dot,i)=>{if(i===best)dot.setAttribute("aria-current","true");else dot.removeAttribute("aria-current");});});},{passive:true});
  dots.forEach((dot,i)=>dot.addEventListener("click",()=>select(i,true)));
  requestAnimationFrame(()=>select(1));mobile.addEventListener?.("change",()=>select(1));
}

document.querySelectorAll('[data-page-back]').forEach(link=>link.addEventListener('click',event=>{try{if(document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1){event.preventDefault();history.back();}}catch{}}));
