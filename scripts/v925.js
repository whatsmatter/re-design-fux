const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();
for(const [n,w,h] of [['d',1440,900],['m',390,844]]){
const p=await b.newPage({viewport:{width:w,height:h}});
await p.goto('https://fu-xu-ry.com/?nc='+Date.now(),{waitUntil:'load'});
await p.waitForTimeout(2500);
const el=await p.$('.fx-silver-mq');
await el.scrollIntoViewIfNeeded();
await p.waitForTimeout(2500);
const info=await p.evaluate(()=>{
 const r=document.querySelector('.fx-silver-mq .wd-products');
 const it=[...r.children];
 const imgs=[...r.querySelectorAll('img')];
 const f=it[0].getBoundingClientRect();
 return {count:it.length,disp:getComputedStyle(r).display,anim:getComputedStyle(r).animationName,w:f.width,h:f.height,imgOk:imgs.filter(i=>i.naturalWidth>1).length,imgs:imgs.length,price:it[0].querySelector('.price').innerText,title:it[0].querySelector('.wd-entities-title').innerText,btnVisible:!!it[0].querySelector('.add_to_cart_button')&&getComputedStyle(it[0].querySelector('.wd-add-btn')).display,x0:r.getBoundingClientRect().x}
});
console.log(n,JSON.stringify(info));
const x1=await p.evaluate(()=>document.querySelector('.fx-silver-mq .wd-products').getBoundingClientRect().x);
await p.waitForTimeout(1500);
const x2=await p.evaluate(()=>document.querySelector('.fx-silver-mq .wd-products').getBoundingClientRect().x);
console.log(n,'x moves',x1,x2);
const sec=await p.$('.fx-silver-mq');
const bb=await sec.boundingBox();
await p.screenshot({path:'silver_'+n+'.png',clip:{x:0,y:Math.max(0,bb.y-200),width:w,height:Math.min(h,bb.height+260)}});
}
await b.close();})();
