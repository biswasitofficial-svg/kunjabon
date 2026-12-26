const {test}=require('node:test');const assert=require('node:assert/strict');const {answerQuestion}=require('../faq.js');
const queries=[
 ['১ কেজি গুড়ের দাম কত?','price','৳৪৯৯'],
 ['delivery charge কত?','delivery','৳৫০'],
 ['নকশিকাঁথার দাম কত?','kantha','চূড়ান্ত'],
 ['hoodie price','hoodie','মূল্য'],
 ['family pack offer','offer','৳৯৪৯'],
 ['bKash payment?','payment','চালু হয়নি'],
 ['পাইকারি দাম কত','wholesale','প্রকাশ করা হয়নি'],
 ['গুড় কীভাবে সংরক্ষণ করব?','storage','মুখবন্ধ'],
 ['how to make patali','process','ছাঁচে'],
 ['how to order','order','শুরু হয়নি']
];
for(const [q,id,expect] of queries)test(q,()=>{const result=answerQuestion(q);assert.equal(result[0].id,id);assert.ok(result[0].text.includes(expect));if(['delivery','hoodie','kantha','wholesale','offer'].includes(id))assert.ok(!result.some(r=>r.id==='price'));});
test('unknown question has no fabricated response',()=>assert.deepEqual(answerQuestion('astronomy black holes'),[]));
test('empty question',()=>assert.deepEqual(answerQuestion(' '),[]));
test('chocolate price never returns gur price',()=>{const results=answerQuestion('চকলেটের দাম কত?');assert.equal(results[0].id,'chocolate');assert.ok(results[0].text.includes('৳৭৪৯'));assert.ok(!results.some(r=>r.id==='price'));});
test('chocolate gift offer never returns gur family offer',()=>{const results=answerQuestion('chocolate gift box offer');assert.deepEqual(results.map(r=>r.id),['chocolate']);});
test('basket price uses basket facts only',()=>{const result=answerQuestion('হোগলার ঝুড়ির দাম কত?');assert.equal(result[0].id,'basket');assert.ok(result[0].text.includes('৳৫৪৯'));assert.ok(!result.some(r=>r.id==='price'));});
for(const [query,id,price] of [['sari flower bouquet price','flowers','৳৬৯৯'],['লোকজ কোস্টারের দাম','coaster','৳১,১৯৯'],['nakshi notebook price','notebook','৳৪৯৯'],['clay decor price','clay','৳৪৯৯'],['hoodie price','hoodie','৳১,০৯৯'],['নকশিকাঁথার দাম','kantha','৳১,৪৯৯']])test(query+' uses its own proposal',()=>{const answers=answerQuestion(query);assert.equal(answers[0].id,id);assert.ok(answers[0].text.includes(price));assert.ok(!answers.some(a=>a.id==='price'||a.id==='offer'));});
