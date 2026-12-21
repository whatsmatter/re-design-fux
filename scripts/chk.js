const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1440,height:900}});
let bytes=0,reqs=0;p.on('response',async r=>{reqs++;try{const l=r.headers()['content-length'];if(l)bytes+=+l}catch{}});
await p.goto('https://fu-xu-ry.com/',{waitUntil:'networkidle',timeout:60000});
const before=await p.evaluate(()=>[...document.images].filter(i=>i.complete&&i.naturalWidth>0).length);
for(let y=0;y<6000;y+=500){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(400);}
await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const im=[...document.images];const bad=im.filter(i=>i.complete&&i.naturalWidth===0).map(i=>(i.currentSrc||i.src).slice(0,110));
const prod=[...document.querySelectorAll('.product img')].map(i=>i.naturalWidth);
return {total:im.length,loaded:im.filter(i=>i.complete&&i.naturalWidth>0).length,bad:bad.slice(0,8),badN:bad.length,prodImgs:prod.length,prodLoaded:prod.filter(w=>w>0).length,
lcp:null}});
console.log('loaded before scroll',before,JSON.stringify(r),'reqs',reqs,'approxMB',(bytes/1e6).toFixed(2));
await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(500);
await p.screenshot({path:'after-scroll-full.png',fullPage:true});
await b.close()})();
