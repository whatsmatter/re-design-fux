const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});await p.goto('https://fu-xu-ry.com/shop/?nc='+Date.now(),{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
console.log(await p.evaluate(()=>document.querySelector('footer').innerText.replace(/\n+/g,' | ')));
await p.screenshot({path:'ft2.png',clip:{x:0,y:0,width:1440,height:200}});await b.close();})();
