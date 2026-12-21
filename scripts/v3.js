const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();
for(const [cls,dur] of [['.fx-silver-mq',36],['.fx-new-mq',32],['.fx-apparel-mq',30],['.fx-acc-mq',34]]){
 for(const [n,w] of [['d',1440],['m',390]]){
  const p=await b.newPage({viewport:{width:w,height:900}});
  await p.goto('https://fu-xu-ry.com/?nc='+Date.now(),{waitUntil:'load'});
  await p.waitForTimeout(2000);
  const r=await p.evaluate(({cls,dur})=>{
   const el=document.querySelector(cls+' .wd-products');const wrap=el.parentElement.getBoundingClientRect();
   const a=el.getAnimations()[0];a.pause();let gap=0,worst=1e9;
   for(let i=0;i<=40;i++){a.currentTime=i/40*dur*1000;const last=el.lastElementChild.getBoundingClientRect().right;const cover=last-wrap.right;worst=Math.min(worst,cover);}
   return {worstCoverPx:Math.round(worst),n:el.children.length};
  },{cls,dur});
  console.log(cls,n,JSON.stringify(r));
 }}
await b.close();})();
