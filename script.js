const products={
  "500g":{label:"Patali Gur · 500g",price:269},
  "1kg":{label:"Patali Gur · 1kg",price:499},
  "2kg":{label:"Family Pack · 2kg",price:949}
};
const deliveryCharge=50;
const productSelect=document.querySelector("#product-select");
const quantity=document.querySelector("#quantity");
const paymentSelect=document.querySelector("#payment-select");
const paymentFields=document.querySelector("#payment-fields");
const stickyBuy=document.querySelector("#sticky-buy");
const isProduct=key=>Object.hasOwn(products,key);
function money(value){return "৳"+Number(value).toLocaleString("en-BD");}
function updateSummary(){
  if(!productSelect || !quantity) return;
  const product=isProduct(productSelect.value)?products[productSelect.value]:null;
  const qty=Math.max(1,Math.min(20,Math.trunc(Number(quantity.value)||1)));
  const subtotal=product?product.price*qty:0;
  document.querySelector("#subtotal").textContent=money(subtotal);
  document.querySelector("#total").textContent=money(subtotal+deliveryCharge);
}
function updatePaymentFields(){
  if(!paymentSelect || !paymentFields)return;
  const needsProof=["bkash","nagad","rocket","bank"].includes(paymentSelect.value);
  paymentFields.hidden=!needsProof;
  paymentFields.querySelectorAll("input").forEach(input=>{input.disabled=!needsProof;});
}
if(productSelect && quantity){
  const params=new URLSearchParams(location.search);
  const initial=params.get("product");
  if(isProduct(initial))productSelect.value=initial;
  const count=Number(params.get("quantity"));
  if(Number.isInteger(count)&&count>=1&&count<=20)quantity.value=String(count);
  productSelect.addEventListener("change",updateSummary);
  quantity.addEventListener("input",updateSummary);
  paymentSelect.addEventListener("change",updatePaymentFields);
  document.querySelector("#order-form").addEventListener("submit",event=>{
    event.preventDefault();
    const feedback=document.querySelector("#form-feedback");
    if(!event.currentTarget.reportValidity())return;
    feedback.textContent="এটি শুধু checkout preview। কোনো অর্ডার পাঠানো হয়নি, টাকা নেওয়া হয়নি এবং তথ্য সংরক্ষণ করা হয়নি।";
    if(typeof feedback.scrollIntoView==="function")feedback.scrollIntoView({block:"center",behavior:"auto"});
  });
  updatePaymentFields();
  updateSummary();
}
if(stickyBuy)stickyBuy.addEventListener("click",()=>document.querySelector("#products")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}));
const menuToggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
if(menuToggle && nav){
  function closeMenu(){nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label","Open navigation");}
  menuToggle.addEventListener("click",()=>{
    const open=nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded",String(open));
    menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){closeMenu();menuToggle.focus();}});
}
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
