const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://fu-xu-ry.com/product-category/tops/',{waitUntil:'load'});await p.waitForTimeout(2500);
console.log(JSON.stringify(await p.evaluate(()=>{
 const ft=document.querySelector('footer');const els=[...ft.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width>200&&r.width<260&&r.height>25&&r.height<40&&r.left<200});
 return els.slice(0,6).map(e=>({tag:e.tagName,cls:String(e.className).slice(0,80),id:e.id,html:e.outerHTML.slice(0,300),bd:getComputedStyle(e).border,w:Math.round(e.getBoundingClientRect().width)}));
})));
await b.close();})();
