const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [vn,w] of [['d',1440],['m',390]]){
 const p=await b.newPage({viewport:{width:w,height:900}});
 await p.goto('https://fu-xu-ry.com/?nc='+Date.now(),{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
 for(const cls of ['fx-new-mq','fx-silver-mq']){
  await p.evaluate(c=>document.querySelector('.'+c).scrollIntoView({block:'center'}),cls);
  await p.waitForTimeout(2500);
  const r=await p.evaluate(c=>{const el=document.querySelector('.'+c+' .wd-products');const cont=el.closest('.wd-products-element').getBoundingClientRect();return [...el.children].map(x=>{const r=x.getBoundingClientRect();const i=x.querySelector('img');return r.right>cont.left&&r.left<cont.right?(i&&i.naturalWidth>0?1:0):null}).filter(v=>v!==null)},cls);
  console.log(vn,cls,'visible cards loaded flags',JSON.stringify(r));
  const h=await p.$('.'+cls);await h.screenshot({path:`four_${cls}_${vn}.png`});
 }
 await p.close();}
await b.close();})();
