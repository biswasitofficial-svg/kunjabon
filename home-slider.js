(()=>{"use strict";
const root=document.querySelector('[data-home-slider]');if(!root)return;
const slides=[...root.querySelectorAll('.feature-slide')],dots=[...root.querySelectorAll('[data-slide-index]')],pause=root.querySelector('[data-slide-pause]'),status=root.querySelector('.slider-status');
const L=window.KunjabonLocale,choose=(bn,en)=>L?.choose(bn,en)??bn;
let index=0,timer,stopped=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='reduce',focused=false,hovered=false;
function display(n,manual=false){index=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.hidden=i!==index);dots.forEach((d,i)=>d.setAttribute('aria-current',String(i===index)));if(manual&&status)status.textContent=choose('স্লাইড '+(index+1)+' / '+slides.length,'Slide '+(index+1)+' of '+slides.length);}
function refresh(){clearInterval(timer);pause.textContent=stopped?choose('চালু করুন','Play'):choose('থামান','Pause');pause.setAttribute('aria-pressed',String(stopped));if(!stopped&&!focused&&!hovered&&!document.hidden)timer=setInterval(()=>display(index+1),5500);}
root.querySelector('[data-slide-prev]').addEventListener('click',()=>{display(index-1,true);refresh()});
root.querySelector('[data-slide-next]').addEventListener('click',()=>{display(index+1,true);refresh()});
dots.forEach((d,i)=>d.addEventListener('click',()=>{display(i,true);refresh()}));
pause.addEventListener('click',()=>{stopped=!stopped;refresh()});
root.addEventListener('focusin',()=>{focused=true;refresh()});
root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget)){focused=false;refresh()}});
root.addEventListener('mouseenter',()=>{hovered=true;refresh()});root.addEventListener('mouseleave',()=>{hovered=false;refresh()});
document.addEventListener('visibilitychange',refresh);display(0);refresh();
})();
