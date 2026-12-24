const products={ "500g":{label:"Patali Gur — 500g",price:269},"1kg":{label:"Patali Gur — 1kg",price:499},"2kg":{label:"Family Pack — 2kg",price:949}};
const productSelect=document.querySelector("#product-select");
const quantity=document.querySelector("#quantity");
const paymentSelect=document.querySelector("#payment-select");
const paymentFields=document.querySelector("#payment-fields");
const subtotalNode=document.querySelector("#subtotal");
const totalNode=document.querySelector("#total");
const deliveryCharge=50;
function updateSummary(){const product=products[productSelect.value];const qty=Math.max(1,Number(quantity.value)||1);const subtotal=product?product.price*qty:0;subtotalNode.textContent="৳"+subtotal.toLocaleString("en-BD");totalNode.textContent="৳"+(subtotal+deliveryCharge).toLocaleString("en-BD");}
function updatePaymentFields(){const needsProof=["bkash","nagad","rocket","bank"].includes(paymentSelect.value);paymentFields.hidden=!needsProof;}
document.querySelectorAll(".select-product").forEach(button=>button.addEventListener("click",()=>{productSelect.value=button.dataset.product;updateSummary();document.querySelector("#order").scrollIntoView({behavior:"smooth"});}));
productSelect.addEventListener("change",updateSummary);quantity.addEventListener("input",updateSummary);paymentSelect.addEventListener("change",updatePaymentFields);
const menuToggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".main-nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.querySelector("#year").textContent=new Date().getFullYear();
document.querySelector("#order-form").addEventListener("submit",event=>{event.preventDefault();const feedback=document.querySelector("#form-feedback");if(!event.currentTarget.reportValidity())return;feedback.textContent="ফর্মের নকশা প্রস্তুত। লাইভ অর্ডার গ্রহণ ও পেমেন্ট যাচাই পরবর্তী ধাপে সংযুক্ত করা হবে।";});
updateSummary();