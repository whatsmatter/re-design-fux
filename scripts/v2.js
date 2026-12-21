const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();
for(const [cls,name] of [['.fx-apparel-mq','app'],['.fx-acc-mq','acc']]){
 for(const [n,w,h] of [['d',1440,900],['m',390,844]]){
  const p=await b.newPage({viewport:{width:w,height:h}});
  await p.goto('https://fu-xu-ry.com/?nc='+Date.now(),{waitUntil:'load'});
  await p.waitForTimeout(2000);
  const el=await p.$(cls); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(2500);
  const info=await p.evaluate((cls)=>{
   const r=document.querySelector(cls+' .wd-products'); const k=[...r.children];
   const half=k.length/2;
   return {n:k.length,fxset:r.style.getPropertyValue('--fxset'),
    first:k.slice(0,half).map(e=>(e.querySelector('.wd-entities-title')||e).innerText.trim()+' | '+((e.querySelector('.price')||{}).innerText||'')),
    seam:k[half].offsetLeft-k[0].offsetLeft, add:!!r.querySelector('.add_to_cart_button')&&getComputedStyle(r.querySelector('.wd-add-btn')).display,
    old:document.querySelectorAll('.mq-t').length};
  },cls);
  const x1=await p.evaluate(c=>document.querySelector(c+' .wd-products').getBoundingClientRect().x,cls);await p.waitForTimeout(1500);
  const x2=await p.evaluate(c=>document.querySelector(c+' .wd-products').getBoundingClientRect().x,cls);
  console.log(name,n,JSON.stringify(info),'move',x1,x2);
  const bb=await el.boundingBox();
  await p.screenshot({path:`${name}_${n}.png`,clip:{x:0,y:Math.max(0,bb.y-200),width:w,height:Math.min(h,bb.height+260)}});
 }}
await b.close();})();
