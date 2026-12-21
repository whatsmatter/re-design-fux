const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [vn,w] of [['d',1440],['m',390]]){const p=await b.newPage({viewport:{width:w,height:900}});
for(const u of ['https://fu-xu-ry.com/shop/','https://fu-xu-ry.com/product-category/tops/','https://fu-xu-ry.com/product/nocturne-black-washed-long-sleeve-tee/']){
await p.goto(u+'?nc='+Date.now(),{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
const r=await p.evaluate(()=>({chips:[...document.querySelectorAll('.fx-chips a')].slice(0,2).map(a=>a.innerText.trim()),on:(document.querySelector('.fx-chips a.on')||{}).innerText,trust:[...document.querySelectorAll('.fx-trust li')].map(l=>l.innerText.trim()),thaiInMain:(document.querySelector('.fx-chips,.fx-trust')? [...document.querySelectorAll('.fx-chips,.fx-trust')].some(e=>/[\u0E00-\u0E7F]/.test(e.innerText)):null),ow:document.documentElement.scrollWidth>innerWidth}));
console.log(vn,u.replace('https://fu-xu-ry.com',''),JSON.stringify(r));}
await p.close();}
await b.close();})();
