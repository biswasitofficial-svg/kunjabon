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
