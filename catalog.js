(() => {
  const bar = document.querySelector('[data-catalog-filters]');
  if (!bar) return;
  const filters = [...bar.querySelectorAll('button[data-filter]')];
  const sections = [...document.querySelectorAll('[data-catalog-category]')];
  const status = document.querySelector('#catalog-status');
  const search = document.querySelector('.catalog-search');
  const input = document.querySelector('#catalog-query');
  const empty = document.querySelector('[data-catalog-empty]');
  let category='all';
  const normalize=value=>String(value||'').normalize('NFC').toLowerCase().replace(/[০-৯]/g,m=>String('০১২৩৪৫৬৭৮৯'.indexOf(m))).replace(/[\u200c\u200d]/g,'').replace(/\s+/g,' ').trim();
  const apply = () => {
    const query=normalize(input?.value).split(' ').filter(Boolean);
    let count=0;
    for (const button of filters) button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    for (const section of sections) {
      const selected=category==='all'||section.dataset.catalogCategory===category;
      let matching=0;
      for(const card of section.querySelectorAll('.catalog-product')){
        const hay=normalize((card.dataset.search||'')+' '+card.textContent);
        const match=selected&&query.every(term=>hay.includes(term));
        card.hidden=!match;if(match)matching++;
      }
      section.hidden=!matching;
      section.querySelector('.swipe-products')?.setAttribute('data-match-count',String(matching));
      count+=matching;
    }
    if(empty)empty.hidden=count!==0;
    if(status)status.textContent=window.KunjabonLocale?.isEnglish()?(count?count+' matching products.':'No matching products.'):count?count+'টি মিল পাওয়া গেছে।':'কোনো মিল পাওয়া যায়নি।';
  };
  function setCategory(value){category=filters.some(b=>b.dataset.filter===value)?value:'all';apply();}
  bar.hidden=false;
  const header=document.querySelector('.site-header');
  if(header&&'ResizeObserver'in window){
    const measure=()=>document.documentElement.style.setProperty('--catalog-header-height',header.getBoundingClientRect().height+'px');
    new ResizeObserver(measure).observe(header);measure();
  }
  if(input){input.value=(new URLSearchParams(location.search).get('q')||'').slice(0,80);input.addEventListener('input',()=>{category='all';apply();});}
  search?.addEventListener('submit',event=>{event.preventDefault();category='all';apply();});
  document.querySelector('[data-clear-search]')?.addEventListener('click',()=>{if(input)input.value='';setCategory('all');input?.focus();});
  filters.forEach(button=>button.addEventListener('click',()=>{
    setCategory(button.dataset.filter);
    if(bar.scrollWidth>bar.clientWidth){
      const left=button.getBoundingClientRect().left-bar.getBoundingClientRect().left+bar.scrollLeft-(bar.clientWidth-button.offsetWidth)/2;
      bar.scrollTo({left,behavior:(matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='reduce')?'instant':'smooth'});
    }
  }));
  apply();
})();
