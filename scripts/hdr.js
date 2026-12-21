const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
for(const [n,u] of [['home','https://fu-xu-ry.com/'],['cat','https://fu-xu-ry.com/product-category/tops/']]){
await p.goto(u,{waitUntil:'load'});await p.waitForTimeout(2500);
console.log(n,JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.whb-row')].map(r=>({cls:r.className.slice(0,60),bg:getComputedStyle(r).backgroundColor,h:Math.round(r.getBoundingClientRect().height),txt:r.innerText.slice(0,60).replace(/\n/g,' ')})))));
await p.screenshot({path:'hdr_'+n+'.png',clip:{x:0,y:0,width:1440,height:260}});}
await b.close();})();
