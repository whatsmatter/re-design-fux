const {chromium}=require('playwright');
const BAD=[[131,183,53],[116,163,47],[251,188,52],[77,172,153]];
(async()=>{const b=await chromium.launch();
const pages=[['shop','https://fu-xu-ry.com/shop/'],['cat','https://fu-xu-ry.com/product-category/tops/'],['product','https://fu-xu-ry.com/product/nocturne-black-washed-long-sleeve-tee/']];
for(const [n,u] of pages){for(const [vn,w,h] of [['d',1440,900],['m',390,844]]){
 const p=await b.newPage({viewport:{width:w,height:h}});
 await p.goto(u,{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,150));}window.scrollTo(0,0);document.querySelectorAll('[class*=cookie],[id*=cookie],[class*=cmplz]').forEach(e=>e.style.display='none');});
 await p.waitForTimeout(800);
 const r=await p.evaluate((BAD)=>{const hits={};const chk=(e,prop,v)=>{const m=v.match(/rgba?\((\d+), (\d+), (\d+)/);if(!m)return;const c=[+m[1],+m[2],+m[3]];if(BAD.some(x=>x[0]==c[0]&&x[1]==c[1]&&x[2]==c[2])){const k=prop+' '+v+' '+e.tagName+'.'+(e.className+'').split(' ').slice(0,2).join('.');hits[k]=(hits[k]||0)+1}};
  document.querySelectorAll('*').forEach(e=>{const s=getComputedStyle(e);if(s.display==='none')return;['color','backgroundColor','borderTopColor'].forEach(p=>{if(p!=='borderTopColor'||parseFloat(s.borderTopWidth)>0)chk(e,p,s[p])})});
  const imgs=[...document.images].filter(i=>i.offsetParent&&(!i.complete||i.naturalWidth===0||/lazy\.svg/.test(i.currentSrc||i.src))).map(i=>(i.currentSrc||i.src).slice(-60));
  const ft=document.querySelector('footer img');
  return {h:document.documentElement.scrollHeight,ow:document.documentElement.scrollWidth>innerWidth,hits,brokenImgs:imgs.slice(0,5),nBroken:imgs.length,footerImg:ft?{src:(ft.currentSrc||ft.src).slice(-50),nw:ft.naturalWidth}:null}},BAD);
 console.log(n,vn,JSON.stringify(r));
 await p.screenshot({path:`full_${n}_${vn}.png`,fullPage:true});
 await p.close();}}
await b.close();})();
