(() => {
  'use strict';
  const knowledge = [
    {id:'flowers',title:'শাড়ির কাপড়ের ফুল',patterns:[/শাড়ির কাপড়ের ফুল|শাড়ির কাপড়ের ফুল|ফুলের তোড়া|ফুলের তোড়া|sari flower|saree flower|fabric flower|bouquet/iu],text:'৫টি কাপড়ের ফুলের তোড়ার প্রস্তাবিত মূল্য ৳৬৯৯। কাপড় ও চূড়ান্ত মাপ নমুনার পর জানানো হবে।',link:'sari-flowers.html',label:'পণ্য ও গল্প দেখুন'},
    {id:'coaster',title:'লোকজ কোস্টার',patterns:[/কোস্টার|coaster|rickshaw art|রিকশা.?আর্ট/iu],text:'৪ পিস লোকজ কোস্টার সেটের প্রস্তাবিত মূল্য ৳১,১৯৯। উপকরণ, মাপ ও ফিনিশ নমুনা যাচাই শেষে প্রকাশ হবে।',link:'folk-coasters.html',label:'পণ্য ও গল্প দেখুন'},
    {id:'notebook',title:'নকশার নোটবুক',patterns:[/নোটবুক|জার্নাল|ডায়েরি|ডায়েরি|notebook|journal|diary/iu],text:'নকশার একটি নোটবুকের প্রস্তাবিত মূল্য ৳৪৯৯। কাগজ, মাপ ও পৃষ্ঠাসংখ্যা চূড়ান্ত নয়।',link:'nakshi-notebook.html',label:'পণ্য ও গল্প দেখুন'},
    {id:'clay',title:'মাটির কারুকাজ',patterns:[/মাটির পাত্র|মাটির বাটি|মাটির কারুকাজ|টেরাকোটা|মৃৎশিল্প|terracotta|clay bowl|clay decor|pottery/iu],text:'দুটি ছোট মাটির সাজসজ্জার পাত্রের প্রস্তাবিত মূল্য ৳৪৯৯। খাদ্য-সংস্পর্শ নিরাপত্তা যাচাই হয়নি।',link:'clay-decor.html',label:'পণ্য ও গল্প দেখুন'},
    {id:'basket',title:'কুঞ্জবনের হাতে বোনা ঝুড়ি',patterns:[/ঝুড়ি|ঝুড়ি|ঝুরি|basket|hogla|kaisa|হোগলা|কাইসা|বেতের ঝুড়ি|বেতের ঝুড়ি|woven tray|nesting/iu],text:'প্রস্তাবিত মূল্য: হ্যান্ডেলওয়ালা ঝুড়ি ৳৫৪৯, তিনটির নেস্টেড স্টোরেজ সেট ৳৯৯৯, আয়তাকার ট্রে ৳৪৪৯। উপকরণ, মাপ ও চূড়ান্ত মূল্য যাচাইয়ের পর প্রকাশ হবে।',link:'woven-baskets.html',label:'ঝুড়ির সংগ্রহ'},
    {id:'chocolate',title:'কুঞ্জবন চকলেট',patterns:[/চকলেট|চকোলেট|ট্রাফল|চকোলাট|chocolate|truffle|roasted nuts|classic milk|dark chocolate/iu],text:'প্রস্তাবিত ৬০ গ্রাম ক্লাসিক মিল্ক ৳১৯৯, ডার্ক ৳২২৯, রোস্টেড নাটস ৳২৪৯ এবং ৯-পিস ট্রাফল বক্স ৳৭৪৯। চূড়ান্ত মূল্য, উপাদান ও অ্যালার্জেন তথ্য যাচাইয়ের আগে বিক্রি শুরু হবে না।',link:'chocolates.html',label:'চকলেটের সংগ্রহ'},
    {id:'offer',title:'ফ্যামিলি অফার',patterns:[/ফ্যামিলি|family|offer|অফার|discount|ছাড়|ছাড়|সাশ্রয়|সাশ্রয়|bundle|কম্বো/iu],text:'২ কেজি পাটালি গুড়ের প্রস্তাবিত মূল্য ৳৯৪৯। দুটি ১ কেজির প্যাকের তুলনায় ৳৪৯ কম। প্রস্তাবিত ডেলিভারি ৳৫০সহ সম্ভাব্য মোট ৳৯৯৯।',link:'patali-gur.html#family-offer',label:'ফ্যামিলি প্যাক দেখুন'},
    {id:'delivery',title:'ডেলিভারি',patterns:[/ডেলিভারি|ডেলিভারী|কুরিয়ার|কুরিয়ার|delivery|shipping|courier|ঢাকা|dhaka|কুমিল্লা|cumilla|comilla/iu],text:'প্রস্তাবিত ডেলিভারি চার্জ ৳৫০। কুমিল্লায় প্রাথমিক সেবার প্রস্তুতি চলছে; এলাকার তালিকা ও সময় এখনো চূড়ান্ত নয়।',link:'patali-gur.html#faq',label:'গুড় নিয়ে জিজ্ঞাসা'},
    {id:'kantha',title:'নকশিকাঁথা',patterns:[/নকশ[িী]?\s*ক[াাঁ]+থা|কাঁথা|kantha|nakshi|nakshi katha|embroidery|কারুশিল্প|craft/iu],text:'নকশিকাঁথার ছোট ওয়াল হ্যাংগিংয়ের প্রস্তাবিত মূল্য ৳১,৪৯৯। চূড়ান্ত মাপ, উপকরণ ও প্রাপ্যতা নমুনা যাচাই শেষে জানানো হবে।',link:'nakshi-kantha.html',label:'নকশিকাঁথার গল্প'},
    {id:'hoodie',title:'পোশাক ও হুডি',patterns:[/হুডি|hoodie|clothes|clothing|পোশাক|সাইজ চার্ট|size chart|gsm/iu],text:'বাংলার শেকড় হুডির প্রস্তাবিত মূল্য ৳১,০৯৯। কাপড়, মাপ ও চূড়ান্ত মূল্য নমুনা যাচাই শেষে জানানো হবে।',link:'hoodie.html',label:'হুডির গল্প'},
    {id:'payment',title:'পেমেন্ট',patterns:[/পেমেন্ট|পেমেন্?ট|বিকাশ|নগদ|রকেট|bkash|nagad|rocket|payment|\bcod\b|cash on delivery|pay money|টাকা পাঠা/iu],text:'পেমেন্ট ও অর্ডার নেওয়া এখনো চালু হয়নি। কোনো নম্বরে অর্থ পাঠাবেন না।',link:'checkout.html',label:'কার্ট দেখুন'},
    {id:'return',title:'ফেরত ও বদল',patterns:[/রিটার্ন|ফেরত|ক্ষতিগ্রস্ত|বদল|রিপ্লেস|refund|return|replacement|damag/iu],text:'ফেরত বা ক্ষতিগ্রস্ত পণ্য বদলের চূড়ান্ত নিয়ম বিক্রি শুরুর আগে প্রকাশ করা হবে।'},
    {id:'source',title:'গুড়ের উৎস',patterns:[/উৎস|রাজশাহী|রাজশাহি|কোথা থেকে|কোথাকার|source|origin|rajshahi|supplier/iu],text:'রাজশাহীর খেজুরের পাটালি সংগ্রহের প্রস্তুতি চলছে। নির্দিষ্ট উৎপাদক ও ব্যাচের তথ্য এখনো নিশ্চিত করা হয়নি।',link:'patali-gur.html#story',label:'গুড়ের গল্প পড়ুন'},
    {id:'purity',title:'উপাদান ও বিশুদ্ধতা',patterns:[/খাঁটি|খাটি|ভেজাল|বিশুদ্ধ|আসল|চিনি|উপাদান|organic|pure|purity|adulterat|sugar|ingredients/iu],text:'শুধু রং বা স্বাদ দিয়ে গুড়ের বিশুদ্ধতা নিশ্চিত করা যায় না। পণ্যের উপাদান ও উৎস যাচাই শেষ হলে নির্দিষ্ট তথ্য প্রকাশ করা হবে।'},
    {id:'storage',title:'সংরক্ষণ',patterns:[/সংরক্ষণ|মেয়াদ|মেয়াদ|expiry|expire|store it|storage|shelf life|ঠান্ডা|ফ্রিজ/iu],text:'সাধারণভাবে পাটালি শুকনা, ঠান্ডা জায়গায় মুখবন্ধ পাত্রে রাখুন; ভেজা চামচ ও রোদ এড়িয়ে চলুন। নির্দিষ্ট মেয়াদ প্যাকের লেবেলে জানানো হবে।'},
    {id:'recipe',title:'রেসিপি',patterns:[/রেসিপি|recipe|পিঠা|পায়েস|পায়েস|payesh|pitha|দুধ.চিড়া|চিড়া/iu],text:'ভাপা পিঠা, পাটালি গুড়ের পায়েস ও দুধ-চিড়ার তিনটি রেসিপি পড়তে পারবেন।',link:'recipes.html',label:'রেসিপি পড়ুন'},
    {id:'process',title:'পাটালি তৈরির পদ্ধতি',patterns:[/কীভাবে তৈরি|কিভাবে তৈরি|তৈরি হয়|তৈরি হয়|প্রস্তুত প্রণালী|how.*made|how.*make|process|জ্বাল/iu],text:'খেজুরগাছের রস জ্বাল দিয়ে ঘন করে ছাঁচে ঢেলে ঠান্ডা করলে পাটালি হয়।',link:'patali-gur.html#making',label:'তৈরির গল্প'},
    {id:'wholesale',title:'পাইকারি',patterns:[/পাইকারি|পাইকারী|হোলসেল|wholesale|bulk|dealer|ডিলার|b2b/iu],text:'পাইকারি মূল্য ও সরবরাহের শর্ত এখনো প্রকাশ করা হয়নি।'},
    {id:'order',title:'অর্ডার',patterns:[/অর্ডার|কিনতে|কেনা|buy|order|purchase|checkout|cart|কার্ট/iu],text:'অর্ডার নেওয়া এখনো শুরু হয়নি। গুড়ের পছন্দের প্যাক কার্টে রেখে সম্ভাব্য মোট মূল্য দেখতে পারেন।',link:'checkout.html',label:'কার্ট দেখুন'},
    {id:'price',title:'গুড়ের প্যাক ও মূল্য',patterns:[/দাম|মূল্য|কত টাকা|কতো টাকা|price|cost|\bkg\b|কেজি|গ্রাম|gram|৫০0|500g|৫০০|প্যাক|pack/iu],text:'গুড়ের প্রস্তাবিত প্যাক মূল্য: ৫০০ গ্রাম ৳২৬৯, ১ কেজি ৳৪৯৯, ২ কেজি ৳৯৪৯। ডেলিভারি আলাদা।',link:'patali-gur.html#products',label:'প্যাকগুলো দেখুন'},
    {id:'gift',title:'উপহার',patterns:[/উপহার|gift|gifting|গিফট/iu],text:'পরিবারের জন্য পাটালি গুড়ের প্যাক, নকশিকাঁথা, হাতে বোনা ঝুড়ি এবং প্রিমিয়াম চকলেট গিফট সংগ্রহ রয়েছে। প্রদর্শিত মূল্য প্রস্তাবিত; অর্ডার এখনো শুরু হয়নি।',link:'gifts.html',label:'উপহারের সংগ্রহ'},
    {id:'contact',title:'যোগাযোগ',patterns:[/যোগাযোগ|ফোন নম্বর|মোবাইল নম্বর|contact|phone|whatsapp|হোয়াটসঅ্যাপ|হোয়াটসঅ্যাপ/iu],text:'যাচাইকৃত ব্যবসায়িক যোগাযোগের তথ্য এখনো প্রকাশ করা হয়নি।'},
    {id:'brand',title:'কুঞ্জবন',patterns:[/কী কী পণ্য|কি কি পণ্য|কোন পণ্য|কুঞ্জবন কি|কুঞ্জবন কী|kunjabon|collection|ক্যাটাগরি|category|কি পাব|কী পাব/iu],text:'কুঞ্জবন বাংলার আঞ্চলিক খাবার, পোশাক, ঐতিহ্যবাহী কারুশিল্প ও উপহারের সংগ্রহ। প্রথম সংগ্রহ পাটালি গুড়।',link:'products.html',label:'সব সংগ্রহ'}
  ];
  const digits='০১২৩৪৫৬৭৮৯';
  function answerQuestion(raw) {
    const q=String(raw||'').normalize('NFC').toLowerCase().replace(/[০-৯]/g,m=>String(digits.indexOf(m))).replace(/\s+/g,' ').trim();
    if(!q)return [];
    const hits=knowledge.filter(k=>k.patterns.some(re=>re.test(q)));
    const ids=new Set(hits.map(k=>k.id));
    // A specific product or service query should not return unrelated gur prices.
    const excluded=new Set();
    if(['kantha','hoodie','delivery','gift','wholesale','contact','payment','return'].some(id=>ids.has(id)))excluded.add('price');
    if(ids.has('offer'))excluded.add('price');
    if(['flowers','coaster','notebook','clay'].some(id=>ids.has(id)))for(const id of ['price','offer','gift','source','purity','storage','process','recipe','order','brand','delivery','kantha','basket'])excluded.add(id);
    if(ids.has('basket'))for(const id of ['price','offer','gift','source','purity','storage','process','recipe','order','brand','delivery','kantha'])excluded.add(id);
    if(ids.has('chocolate'))for(const id of ['price','offer','gift','source','purity','storage','process','recipe','order','brand','delivery'])excluded.add(id);
    if(ids.has('payment'))excluded.add('order');
    if(ids.has('kantha')||ids.has('hoodie'))excluded.add('order');
    return hits.filter(k=>!excluded.has(k.id)).slice(0,3);
  }
  if(typeof module==='object'&&module.exports){module.exports={answerQuestion};return;}
  document.querySelectorAll('[data-ask-question]').forEach(widget=>{
    const form=widget.querySelector('form'),field=widget.querySelector('input'),answer=widget.querySelector('.ask-answer');
    function show(query){
      const results=answerQuestion(query);
      answer.replaceChildren();
      if(!results.length){
        const p=document.createElement('p');p.textContent='এই প্রশ্নের নিশ্চিত উত্তর এখনো নেই। দাম, প্যাক, উৎস, সংরক্ষণ, ডেলিভারি বা সংগ্রহ নিয়ে আরেকটি প্রশ্ন করুন।';answer.append(p);
      }else for(const result of results){
        const block=document.createElement('article'),title=document.createElement('strong'),p=document.createElement('p');
        title.textContent=result.title;p.textContent=result.text;block.append(title,p);
        if(result.link){const a=document.createElement('a');a.href=result.link;a.textContent=result.label+' ↗';a.className='text-link';block.append(a);}
        answer.append(block);
      }
      answer.hidden=false;
    }
    form.addEventListener('submit',e=>{e.preventDefault();if(field.value.trim())show(field.value);});
    widget.querySelectorAll('[data-ask-suggestion]').forEach(b=>b.addEventListener('click',()=>{field.value=b.dataset.askSuggestion;show(field.value);}));
  });
})();
