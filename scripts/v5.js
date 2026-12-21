const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://fu-xu-ry.com/?nc='+Date.now(),{waitUntil:'load'});await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{const w=document.querySelector('[data-id="newsletter-form"]');if(!w)return 'no widget';const cs=getComputedStyle(w);return {cls:w.className,maxw:cs.maxWidth,pad:cs.padding,bg:cs.backgroundColor,kids:[...w.children].map(c=>c.tagName+'.'+c.className)}}));
await b.close();})();
