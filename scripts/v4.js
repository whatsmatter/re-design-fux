const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();
for(const [n,w] of [['d',1440],['m',390]]){
 const p=await b.newPage({viewport:{width:w,height:900}});
 await p.goto('https://fu-xu-ry.com/?nc='+Date.now(),{waitUntil:'load'});
 await p.waitForTimeout(2500);
 const info=await p.evaluate(()=>{
  const f=document.querySelector('.elementor-element-newsletter-form form.mc4wp-form');
  if(!f) return {form:false};
  const names=[...f.querySelectorAll('input')].map(i=>i.name+':'+i.type+(getComputedStyle(i).display==='none'?'(hidden)':''));
  const sub=f.querySelector('input[type=submit]');
  return {form:true,id:f.dataset.id||f.className,inputs:names,submitBg:getComputedStyle(sub).backgroundColor,h:Math.round(sub.getBoundingClientRect().height),igLabels:[...document.querySelectorAll('img')].filter(i=>/Instagram @fuxury/.test(i.alt)).length,h2:[...document.querySelectorAll('h2')].map(e=>e.innerText).filter(t=>/Lookbook|@fuxury/.test(t))};
 });
 console.log(n,JSON.stringify(info));
 const el=await p.$('.elementor-element-newsletter-form'); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(800);
 const bb=await el.boundingBox();
 await p.screenshot({path:'nl_'+n+'.png',clip:{x:0,y:Math.max(0,bb.y-330),width:w,height:Math.min(880,bb.height+380)}});
}
await b.close();})();
