const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();for(const w of [1440,390]){const p=await b.newPage({viewport:{width:w,height:900}});await p.goto('https://fu-xu-ry.com/?nc='+Date.now(),{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
console.log(w,JSON.stringify(await p.evaluate(()=>({ow:document.documentElement.scrollWidth>innerWidth,submit:(document.querySelector('.mc4wp-form input[type=submit]')||{}).value,footer:[...document.querySelectorAll('footer a,footer p,footer li')].map(e=>e.innerText.trim()).filter(t=>t).slice(0,14)}))));await p.close();}
await b.close();})();
