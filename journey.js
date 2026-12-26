/* Progressive enhancement: mark the scene in focus and expose chapter progress.
   No scroll trapping; every illustration and all information are available without JS. */
const panels=[...document.querySelectorAll(".journey-panel")];
if(panels.length){
  const motion=!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&document.documentElement.dataset.motion!=="reduce";
  if("IntersectionObserver" in window && motion){
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        entry.target.classList.toggle("is-active",entry.isIntersecting);
      }
    },{threshold:.35});
    panels.forEach(panel=>observer.observe(panel));
  }
}
const tabs=[...document.querySelectorAll('.landing-page .main-nav a[href^="#"]:not(.button)')];
if(tabs.length){
  function selectTab(hash){tabs.forEach(tab=>{if(tab.getAttribute('href')===hash)tab.setAttribute('aria-current','location');else tab.removeAttribute('aria-current');});}
  tabs.forEach(tab=>tab.addEventListener('click',()=>selectTab(tab.getAttribute('href'))));
  selectTab(location.hash||'#home');
  window.addEventListener('hashchange',()=>selectTab(location.hash||'#home'));
}
