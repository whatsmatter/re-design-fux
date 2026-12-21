const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [vn,w] of [['d',1440],['m',390]]){
 const p=await b.newPage({viewport:{width:w,height:900}});
 await p.goto('https://fu-xu-ry.com/?nc='+Date.now(),{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=500){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,150));}});
 await p.waitForTimeout(1500);
 for(const cls of ['fx-new-mq','fx-silver-mq']){
  const r=await p.evaluate(async(cls)=>{const el=document.querySelector('.'+cls+' .wd-products');if(!el)return null;const cards=[...el.children];const cont=el.closest('.wd-products-element').getBoundingClientRect();const fx=el.style.getPropertyValue('--fxset');const ids=cards.slice(0,4).map(c=>c.dataset.id);const names=cards.slice(0,4).map(c=>(c.querySelector('.wd-entities-title')||{}).innerText);
   // coverage sampling across animation
   let worst=1e9;const dur=parseFloat(getComputedStyle(el).animationDuration)*1000;const anim=el.getAnimations()[0];for(let i=0;i<=20;i++){anim.currentTime=dur*i/20;anim.pause();await new Promise(r=>setTimeout(r,20));const last=cards[cards.length-1].getBoundingClientRect();worst=Math.min(worst,last.right-cont.right);const first=cards[0].getBoundingClientRect();}
   anim.play();
   return {n:cards.length,fxset:fx,ids,names,minRightOverhang:Math.round(worst),loaded:cards.slice(0,4).every(c=>{const i=c.querySelector('img');return i&&i.naturalWidth>0})}},cls);
  console.log(vn,cls,JSON.stringify(r));}
 await p.close();}
await b.close();})();
