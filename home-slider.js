(()=>{"use strict";
const root=document.querySelector('[data-home-slider]');if(!root)return;
const slides=[...root.querySelectorAll('.feature-slide')],dots=[...root.querySelectorAll('[data-slide-index]')],pause=root.querySelector('[data-slide-pause]'),status=root.querySelector('.slider-status');
const L=window.KunjabonLocale,choose=(bn,en)=>L?.choose(bn,en)??bn;
let index=0,timer,stopped=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='reduce',focused=false,hovered=false;
function display(n,manual=false){index=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.hidden=i!==index);dots.forEach((d,i)=>d.setAttribute('aria-current',String(i===index)));if(manual&&status)status.textContent=choose('স্লাইড '+(index+1)+' / '+slides.length,'Slide '+(index+1)+' of '+slides.length);}
function refresh(){clearInterval(timer);const label=stopped?choose('স্লাইড চালু করুন','Play slideshow'):choose('স্লাইডে বিরতি','Pause slideshow');pause.setAttribute('aria-label',label);pause.title=label;pause.innerHTML=stopped?'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><rect x="7" y="5" width="4" height="14" rx="1.5" fill="currentColor"/><rect x="14" y="5" width="4" height="14" rx="1.5" fill="currentColor"/></svg>';pause.setAttribute('aria-pressed',String(stopped));if(!stopped&&!focused&&!hovered&&!document.hidden)timer=setInterval(()=>display(index+1),5500);}
root.querySelector('[data-slide-prev]').addEventListener('click',()=>{display(index-1,true);refresh()});
root.querySelector('[data-slide-next]').addEventListener('click',()=>{display(index+1,true);refresh()});
dots.forEach((d,i)=>d.addEventListener('click',()=>{display(i,true);refresh()}));
pause.addEventListener('click',()=>{stopped=!stopped;refresh()});
root.addEventListener('focusin',()=>{focused=true;refresh()});
root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget)){focused=false;refresh()}});
root.addEventListener('mouseenter',()=>{hovered=true;refresh()});root.addEventListener('mouseleave',()=>{hovered=false;refresh()});
document.addEventListener('visibilitychange',refresh);display(0);refresh();
})();

(()=>{const track=document.querySelector('.offer-track');if(!track)return;const cards=[...track.querySelectorAll('.offer-slide')],dots=[...document.querySelectorAll('.offer-track-dots span')];let idx=0;function update(){const rect=track.getBoundingClientRect();idx=cards.reduce((best,c,i)=>Math.abs(c.getBoundingClientRect().left-rect.left)<Math.abs(cards[best].getBoundingClientRect().left-rect.left)?i:best,0);dots.forEach((d,i)=>d.classList.toggle('active',i===idx));}function select(n){n=Math.max(0,Math.min(cards.length-1,n));const left=track.scrollLeft+cards[n].getBoundingClientRect().left-track.getBoundingClientRect().left;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='reduce';track.scrollTo({left,behavior:reduce?'instant':'smooth'});dots.forEach((d,i)=>d.classList.toggle('active',i===n));}track.addEventListener('scroll',update,{passive:true});document.querySelector('[data-offer-prev]')?.addEventListener('click',()=>select(idx-1));document.querySelector('[data-offer-next]')?.addEventListener('click',()=>select(idx+1));update();})();
