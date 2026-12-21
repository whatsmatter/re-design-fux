const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://fu-xu-ry.com/',{waitUntil:'networkidle',timeout:60000});
for(let y=0;y<6000;y+=400){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(500);}
const r=await p.evaluate(()=>{const c=[...document.querySelectorAll('.wd-product')];
const imgs=c.map(e=>e.querySelector('img'));
return {cards:c.length,noImgTag:imgs.filter(i=>!i).length,loaded:imgs.filter(i=>i&&i.naturalWidth>0).length,
sample:imgs.slice(0,3).map(i=>i&&[i.getAttribute('src')&&i.getAttribute('src').slice(0,100),i.naturalWidth,i.getAttribute('alt')])}});
console.log(JSON.stringify(r));
await p.evaluate(()=>window.scrollTo(0,1000));await p.waitForTimeout(800);
await p.screenshot({path:'products-view.png'});
await b.close()})();
