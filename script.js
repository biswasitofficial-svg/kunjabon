const products={
  "500g":{label:"Patali Gur · 500g",price:269},
  "1kg":{label:"Patali Gur · 1kg",price:499},
  "2kg":{label:"Family Pack · 2kg",price:949}
};
const productSelect=document.querySelector("#product-select");
const quantity=document.querySelector("#quantity");
const paymentSelect=document.querySelector("#payment-select");
const paymentFields=document.querySelector("#payment-fields");
const subtotalNode=document.querySelector("#subtotal");
const totalNode=document.querySelector("#total");
const stickyLabel=document.querySelector("#sticky-product-label");
const stickyPrice=document.querySelector("#sticky-product-price");
const stickyBuy=document.querySelector("#sticky-buy");
const deliveryCharge=50;

function money(value){return "৳"+Number(value).toLocaleString("en-BD");}
function updateSummary(){
  const product=products[productSelect.value];
  const qty=Math.max(1,Math.min(20,Number(quantity.value)||1));
  const subtotal=product?product.price*qty:0;
  subtotalNode.textContent=money(subtotal);
  totalNode.textContent=money(subtotal+deliveryCharge);
  if(product){
    stickyLabel.textContent=product.label+" · "+qty+" pack"+(qty>1?"s":"");
    stickyPrice.textContent=money(product.price*qty)+" · Buy now";
    stickyBuy.setAttribute("aria-label","Order "+product.label+" for "+money(product.price*qty));
    stickyBuy.classList.add("has-selection");
  }else{
    stickyLabel.textContent="Choose your pack";
    stickyPrice.textContent="Buy now";
    stickyBuy.setAttribute("aria-label","Choose a KUNJABON product");
    stickyBuy.classList.remove("has-selection");
  }
}
function updatePaymentFields(){
  const needsProof=["bkash","nagad","rocket","bank"].includes(paymentSelect.value);
  paymentFields.hidden=!needsProof;
}
function goToOrder(){
  if(!productSelect.value){
    document.querySelector("#products").scrollIntoView({behavior:"smooth",block:"start"});
    return;
  }
  document.querySelector("#order").scrollIntoView({behavior:"smooth",block:"start"});
}
document.querySelectorAll(".select-product").forEach(button=>button.addEventListener("click",()=>{
  productSelect.value=button.dataset.product;
  updateSummary();
  goToOrder();
}));
productSelect.addEventListener("change",updateSummary);
quantity.addEventListener("input",updateSummary);
paymentSelect.addEventListener("change",updatePaymentFields);
stickyBuy.addEventListener("click",goToOrder);

const menuToggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
menuToggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
}));

const revealItems=document.querySelectorAll("[data-reveal]");
if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },{threshold:0.14,rootMargin:"0px 0px -35px 0px"});
  revealItems.forEach(item=>revealObserver.observe(item));
}else{
  revealItems.forEach(item=>item.classList.add("is-visible"));
}

document.querySelector("#year").textContent=new Date().getFullYear();
document.querySelector("#order-form").addEventListener("submit",event=>{
  event.preventDefault();
  const feedback=document.querySelector("#form-feedback");
  if(!event.currentTarget.reportValidity())return;
  feedback.textContent="ফর্মের নকশা প্রস্তুত। লাইভ অর্ডার গ্রহণ ও পেমেন্ট যাচাই পরবর্তী ধাপে সংযুক্ত করা হবে।";
});
updateSummary();
