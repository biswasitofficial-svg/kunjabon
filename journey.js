/* Progressive enhancement: mark the scene in focus and expose chapter progress.
   No scroll trapping; every illustration and all information are available without JS. */
const panels=[...document.querySelectorAll(".journey-panel")];
if(panels.length){
  const motion=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if("IntersectionObserver" in window && motion){
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        entry.target.classList.toggle("is-active",entry.isIntersecting);
      }
    },{threshold:.35});
    panels.forEach(panel=>observer.observe(panel));
  }
}
