const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://fu-xu-ry.com/shop/',{waitUntil:'networkidle'});
await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=300){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,250));}});
await p.waitForTimeout(2500);
console.log(JSON.stringify(await p.evaluate(()=>[...document.querySelectorAll('.wd-product .wd-product-img-link img')].map(i=>[i.alt.slice(0,24),i.naturalWidth,/lazy|data:image/.test(i.currentSrc)]))));
await b.close();})();
