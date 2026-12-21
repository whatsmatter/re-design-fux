const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [n,w,h] of [['desktop',1440,900],['mobile',390,844]]){
const p=await b.newPage({viewport:{width:w,height:h}});
const t=Date.now();await p.goto('https://fu-xu-ry.com/',{waitUntil:'networkidle',timeout:60000}).catch(e=>console.log('goto',e.message));
console.log(n,'load ms',Date.now()-t);
await p.screenshot({path:n+'-fold.png'});
await p.screenshot({path:n+'-full.png',fullPage:true});
console.log(n,'height',await p.evaluate(()=>document.body.scrollHeight));
await p.close();}
await b.close()})();
