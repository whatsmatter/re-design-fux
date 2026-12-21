const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [n,u] of [['shop','https://fu-xu-ry.com/shop/'],['cat','https://fu-xu-ry.com/product-category/tops/'],['product','https://fu-xu-ry.com/product/nocturne-black-washed-long-sleeve-tee/']]){
 for(const [vn,w] of [['d',1440],['m',390]]){
  const p=await b.newPage({viewport:{width:w,height:900}});
  await p.goto(u+'?nocache='+Date.now(),{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}window.scrollTo(0,0);document.querySelectorAll('[class*=cookie],[id*=cookie],[class*=cmplz]').forEach(e=>e.style.display='none')});
  await p.waitForTimeout(600);
  const r=await p.evaluate(()=>{const a=[...document.querySelectorAll('.wd-product .wd-product-img-link')].filter(e=>e.offsetParent).slice(0,12).map(e=>{const r=e.getBoundingClientRect();return +(r.width/r.height).toFixed(3)});
   return {ratios:[...new Set(a)],copy:(document.querySelector('.copyrights-wrapper, .wd-copyrights, footer .copyrights')||{}).innerText||null,heads:[...document.querySelectorAll('.wd-el-title,.title,h2,h4')].map(e=>e.innerText.trim()).filter(t=>/like|ชอบ/i.test(t)),ow:document.documentElement.scrollWidth>innerWidth,hasBased:document.body.innerText.includes('Based on WoodMart')}});
  console.log(n,vn,JSON.stringify(r));
  if(n!=='cat')await p.screenshot({path:`v_${n}_${vn}.png`,fullPage:true});
  await p.close();}}
await b.close();})();
