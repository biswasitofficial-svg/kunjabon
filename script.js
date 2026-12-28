const L=window.KunjabonLocale; const say=(bn,en)=>L?.choose(bn,en)??bn;
const products=Object.freeze({
  "500g":{label:say("পাটালি গুড় · ৫০০ গ্রাম","Patali Gur · 500 g"),price:269,weight:"500 g"},
  "1kg":{label:say("পাটালি গুড় · ১ কেজি","Patali Gur · 1 kg"),price:499,weight:"1 kg"},
  "2kg":{label:say("পারিবারিক প্যাক · ২ কেজি","Family Pack · 2 kg"),price:949,weight:"2 kg"},
  "hoodie":{label:say("বাংলার শেকড় হুডি","Bengal Roots hoodie"),price:1099,image:"assets/photos/hoodie-branded.webp"},
  "kantha":{label:say("নকশিকাঁথার দেয়ালসজ্জা","Nakshi kantha wall art"),price:1499,image:"assets/photos/kantha-wall-concept.webp"},
  "basket-handle":{label:say("হাতলওয়ালা উপহারের ঝুড়ি","Handled gift basket"),price:549,image:"assets/photos/basket-handle.webp"},
  "basket-nesting":{label:say("তিন আকারের ঝুড়ির সেট","Three nesting baskets"),price:999,image:"assets/photos/basket-nesting.webp"},
  "basket-tray":{label:say("আয়তাকার বোনা ট্রে","Rectangular woven tray"),price:449,image:"assets/photos/basket-tray.webp"},
  "sari-flowers":{label:say("শাড়ির কাপড়ের ফুল","Sari fabric flowers"),price:699,image:"assets/photos/sari-flowers.webp"},
  "folk-coasters":{label:say("লোকজ কোস্টার সেট","Folk coaster set"),price:1199,image:"assets/photos/folk-coasters.webp"},
  "nakshi-notebook":{label:say("লোকজ নকশার খাতা","Folk-pattern notebook"),price:499,image:"assets/photos/nakshi-notebook.webp"},
  "clay-decor":{label:say("মাটির কারুকাজ","Clay decor"),price:499,image:"assets/photos/clay-decor.webp"},
  "truffle-box":{label:say("ট্রাফল উপহারের বাক্স","Chocolate truffle gift box"),price:749,image:"assets/photos/chocolate-truffles.webp"},
  "classic-milk":{label:say("ক্লাসিক মিল্ক চকলেট","Classic milk chocolate"),price:199,image:"assets/photos/chocolate-milk.webp"},
  "dark-chocolate":{label:say("ডার্ক চকলেট","Dark chocolate"),price:229,image:"assets/photos/chocolate-dark.webp"},
  "roasted-nuts":{label:say("ভাজা বাদামের চকলেট","Roasted nut chocolate"),price:249,image:"assets/photos/chocolate-nuts.webp"},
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
function cartTotals(){const count=Object.values(cart).reduce((s,n)=>s+n,0);const subtotal=Object.entries(cart).reduce((s,[key,n])=>s+products[key].price*n,0);const deliveryPending=Object.keys(cart).some(key=>!!products[key].image);return {count,subtotal,deliveryPending,total:subtotal+(count&&!deliveryPending?deliveryCharge:0)};}
function setQuantity(key,qty){if(!isProduct(key))return;const n=Math.max(0,Math.min(20,Math.trunc(Number(qty)||0)));if(n)cart[key]=n;else delete cart[key];persist();renderCart();}
function setText(selector,value){const node=document.querySelector(selector);if(node)node.textContent=value;}
const checkoutForm=document.querySelector("#cart-panel");
function renderCart(){
  const {count,subtotal,total,deliveryPending}=cartTotals();
  setText("#cart-count",String(count));
  document.querySelectorAll("[data-inbox-count]").forEach(node=>{node.textContent=String(count);node.setAttribute("aria-label",say("কার্টে "+count+"টি পণ্য",count+" items in cart"));});
  document.querySelectorAll("[data-nav-count]").forEach(node=>{node.hidden=!count;node.textContent=String(count);node.closest("a")?.setAttribute("aria-label",count?say("কার্টে "+count+"টি পণ্য","Cart, "+count+" items"):say("আপনার কার্ট","Your cart"));});
  setText("#subtotal",money(subtotal));
  setText("#delivery-charge",deliveryPending?say("পরে জানানো হবে","To be confirmed"):money(count?deliveryCharge:0));
  setText("#total-label",deliveryPending?say("পণ্যের মোট (ডেলিভারি বাদে)","Total before delivery"):say("মোট","Total"));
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
  const catalogGrid=document.querySelector('.checkout-product-grid');
  for(const key of Object.keys(cart)){
    const item=products[key]; if(!item.image||!catalogGrid)continue;
    const article=document.createElement('article');article.className='checkout-product-card checkout-story-product';article.dataset.cartCard=key;
    const choice=document.createElement('button');choice.type='button';choice.className='pack-choice';choice.setAttribute('data-choose-pack','');
    const img=document.createElement('img');img.src=item.image;img.alt='';img.width=100;img.height=100;img.loading='lazy';
    const name=document.createElement('strong');name.textContent=item.label;const price=document.createElement('small');price.textContent=money(item.price);choice.append(img,name,price);
    const step=document.createElement('div');step.className='cart-stepper';
    const minus=document.createElement('button');minus.type='button';minus.setAttribute('data-minus','');minus.setAttribute('aria-label',say('একটি সরান: ','Remove one: ')+item.label);minus.textContent='−';
    const qty=document.createElement('span');qty.setAttribute('data-cart-qty','');qty.setAttribute('aria-live','polite');qty.textContent='0';
    const plus=document.createElement('button');plus.type='button';plus.setAttribute('data-plus','');plus.setAttribute('aria-label',say('একটি যোগ করুন: ','Add one: ')+item.label);plus.textContent='+';
    step.append(minus,qty,plus);article.append(choice,step);catalogGrid.append(article);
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

// Product story directory: jump directly to a selected, shareable chapter.
const storyChoice=document.querySelector('#story-choice');
const storyGo=document.querySelector('#story-go');
if(storyChoice&&storyGo){
  storyGo.disabled=!storyChoice.value;
  storyChoice.addEventListener('change',()=>{storyGo.disabled=!storyChoice.value});
  storyGo.addEventListener('click',()=>{
    const target=document.getElementById(storyChoice.value);
    if(!target?.matches('[data-story-product]'))return;
    location.hash=target.id;
    target.scrollIntoView({block:'start',behavior:'instant'});
    target.querySelector('h2')?.setAttribute('tabindex','-1');
    target.querySelector('h2')?.focus({preventScroll:true});
  });
}

// Register offline-capable service worker after initial load.
if(typeof navigator!=='undefined'&&'serviceWorker' in navigator&&typeof location!=='undefined'&&/^https?:$/.test(location.protocol)&&typeof window!=='undefined'&&typeof window.addEventListener==='function'){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js').catch(()=>{});});
}

