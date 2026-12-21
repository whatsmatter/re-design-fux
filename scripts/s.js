const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [vn,w] of [['d',1440],['m',390]]){const p=await b.newPage({viewport:{width:w,height:900}});
await p.goto('https://fu-xu-ry.com/?nc='+Date.now(),{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
const r=await p.evaluate(()=>{const el=document.querySelector('.fx-silver-mq .wd-products');const c=[...el.children];return {n:c.length,fxset:el.style.getPropertyValue('--fxset'),first4:c.slice(0,4).map(x=>x.dataset.id+' '+((x.querySelector('.price')||{}).innerText||'')),clone_matches:c.slice(0,4).every((x,i)=>x.dataset.id===c[4+i].dataset.id)}});
console.log(vn,JSON.stringify(r));await p.close();}
await b.close();})();
