const products=Object.freeze({
  "500g":{label:"Patali Gur · 500g",price:269,weight:"500 g"},
  "1kg":{label:"Patali Gur · 1kg",price:499,weight:"1 kg"},
  "2kg":{label:"Family Pack · 2kg",price:949,weight:"2 kg"}
});
const paymentOptions=Object.freeze({cod:"Cash on Delivery",bkash:"bKash",nagad:"Nagad",rocket:"Rocket",bank:"Bank Transfer"});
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
const checkoutForm=document.querySelector("#order-form");
const stickyBuy=document.querySelector("#sticky-buy");
function renderCart(){
  const {count,subtotal,total}=cartTotals();
  setText("#cart-count",String(count));
  document.querySelectorAll("[data-nav-count]").forEach(node=>{node.hidden=!count;node.textContent=String(count);node.closest("a")?.setAttribute("aria-label",count?"Checkout preview, "+count+" packs":"Checkout preview");});
  setText("#sticky-product-label",count?count+" pack"+(count===1?"":"s")+" in your cart":"Choose your pack");
  setText("#sticky-product-price",count?money(subtotal)+" · Checkout":"Checkout");
  if(stickyBuy)updateBuybar();
  setText("#subtotal",money(subtotal));
  setText("#delivery-charge",money(count?deliveryCharge:0));
  setText("#total",money(total));
  setText("#sticky-total",money(total));
  setText("#payment-total",money(total));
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
    button.textContent=count?"Added ("+count+") · Add more":"Add to Cart +";
    button.setAttribute("aria-label",button.textContent+" · "+products[button.dataset.product].label);
  });
}
const cartNotice=document.querySelector("#cart-notice");
document.querySelectorAll(".select-product[data-product]").forEach(button=>{
  button.addEventListener("click",event=>{
    const key=button.dataset.product;if(!isProduct(key))return;
    event.preventDefault();setQuantity(key,(cart[key]||0)+1);
    if(cartNotice)cartNotice.textContent=products[key].label+" added to cart.";
  });
});
function updateBuybar(){
  const bar=stickyBuy?.closest(".mobile-buybar");
  if(!bar)return;
  const hero=document.querySelector(".landing-page #home");
  if(hero)bar.hidden=hero.getBoundingClientRect().bottom>0;
}
if(stickyBuy){window.addEventListener("scroll",updateBuybar,{passive:true});window.addEventListener("resize",updateBuybar);}
if(stickyBuy)stickyBuy.addEventListener("click",()=>{
  window.location.href="checkout.html";
});
const checkoutDialog=document.querySelector("#payment-dialog");
let method="";
if(checkoutForm){
  const previewSubmit=document.querySelector("[data-preview-submit]");
  if(previewSubmit)previewSubmit.disabled=false;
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
  const paymentStep=document.querySelector("#payment-step");
  const paymentList=document.querySelector("#payment-list");
  const chooseTitle=document.querySelector("#payment-title");
  function showMethods(){
    method="";
    chooseTitle.textContent="Choose payment method";
    paymentList.hidden=false;paymentStep.hidden=true;
  }
  document.querySelectorAll("[data-payment-method]").forEach(button=>button.addEventListener("click",()=>{
    const selected=button.dataset.paymentMethod;if(!Object.hasOwn(paymentOptions,selected))return;
    method=selected;
    chooseTitle.textContent=paymentOptions[method];
    paymentList.hidden=true;paymentStep.hidden=false;
    setText("#payment-method-name",paymentOptions[method]);
    setText("#payment-step-total",money(cartTotals().total));
    setText("#payment-status",method==="cod"?"Cash on Delivery order confirmation is not enabled yet. No order has been placed.":"Verified payment account details are not configured. Please do not send money or upload payment proof.");
    setText("#payment-final-button",method==="cod"?"Order confirmation unavailable":"Payment unavailable");
  }));
  document.querySelector("#change-payment")?.addEventListener("click",showMethods);
  document.querySelector("#close-payment")?.addEventListener("click",()=>checkoutDialog.close());
  checkoutDialog?.addEventListener("click",event=>{if(event.target===checkoutDialog)checkoutDialog.close();});
  checkoutForm.addEventListener("submit",event=>{
    event.preventDefault();
    const feedback=document.querySelector("#form-feedback");
    if(!cartTotals().count){feedback.textContent="অন্তত একটি প্যাক বেছে নিন।";document.querySelector("#product-picker")?.scrollIntoView({block:"start"});return;}
    if(!checkoutForm.reportValidity())return;
    feedback.textContent="";
    if(checkoutDialog&&typeof checkoutDialog.showModal==="function"){showMethods();renderCart();checkoutDialog.showModal();}
    else{feedback.textContent="Payment chooser unavailable. No payment or order has been submitted.";}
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
  function select(index,smooth=false){if(!mobile.matches||!cards[index])return;track.scrollTo({left:leftFor(index),behavior:smooth&&!reduced.matches?"smooth":"auto"});dots.forEach((dot,i)=>{if(i===index)dot.setAttribute("aria-current","true");else dot.removeAttribute("aria-current");});}
  let pending=false;
  track.addEventListener("scroll",()=>{if(pending||!mobile.matches)return;pending=true;requestAnimationFrame(()=>{pending=false;let best=0,distance=Infinity;cards.forEach((card,i)=>{const d=Math.abs(leftFor(i)-track.scrollLeft);if(d<distance){best=i;distance=d;}});dots.forEach((dot,i)=>{if(i===best)dot.setAttribute("aria-current","true");else dot.removeAttribute("aria-current");});});},{passive:true});
  dots.forEach((dot,i)=>dot.addEventListener("click",()=>select(i,true)));
  requestAnimationFrame(()=>select(1));mobile.addEventListener?.("change",()=>select(1));
}
