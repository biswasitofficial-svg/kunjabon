const {test}=require('node:test'); const assert=require('node:assert/strict'); const fs=require('node:fs'); const path=require('node:path');
const root=path.resolve(__dirname,'..'); const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const source=read('about.html');
test('story directory covers all 16 product variants and links to existing product pages',()=>{
 const chapters=[...source.matchAll(/<section class="story-chapter story-product" id="([^"]+)"[\s\S]*?<\/section>/g)];
 assert.equal(chapters.length,16); assert.equal(new Set(chapters.map(m=>m[1])).size,16);
 for(const [chapter,id] of chapters) {
  assert.ok(source.includes('<option value="'+id+'">'),id);
  assert.equal((chapter.match(/class="story-step"/g)||[]).length,3,id);
  const [file,anchor]=chapter.match(/class="story-detail-link" href="([^"]+)"/)[1].split('#');
  assert.match(chapter,/href="checkout.html\?product=[a-z0-9-]+"/); const destination=read(file); if(anchor) assert.ok(destination.includes('id="'+anchor+'"'),id);
 }
 assert.ok(source.includes('story-experience')); assert.ok(source.includes('story-start'));
});
test('story chapter design shares mobile snap, bilingual choices and truthful concept labels',()=>{
 assert.ok(read('sections.css').includes('.story-scroll{min-height:0'));
 assert.ok(read('locale.js').includes('Choose a product story'));
 assert.ok(read('script.js').includes("target?.matches('[data-story-product]')"));
 assert.equal((source.match(/পণ্যের নকশা<\/figcaption>/g)||[]).length,16);
 assert.ok(source.includes('এখনো কোনো যাচাই করা ক্রেতার মতামত যোগ করা হয়নি'));
});
