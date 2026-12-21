const {chromium}=require('playwright');
const re=/[\u0E00-\u0E7F]/;
(async()=>{const b=await chromium.launch();for(const w of [1440,390]){const p=await b.newPage({viewport:{width:w,height:900}});
for(const u of ['/','/shop/','/product/nocturne-black-washed-long-sleeve-tee/']){await p.goto('https://fu-xu-ry.com'+u+'?nc='+Date.now(),{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
const r=await p.evaluate(()=>{const re=/[\u0E00-\u0E7F]/;const alts=[...document.images].map(i=>i.alt).filter(a=>re.test(a));const top=(document.querySelector('.whb-top-bar')||{}).innerText;const txt=[];const wk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=wk.nextNode()){const t=n.textContent.trim();if(t&&re.test(t)&&!/^[฿]+$/.test(t)&&!['SCRIPT','STYLE'].includes(n.parentElement.tagName))txt.push(t.slice(0,50))}return {thaiAlts:alts.length,topbar:top?top.replace(/\n+/g,' | ').slice(0,120):null,thaiText:txt.slice(0,8),ow:document.documentElement.scrollWidth>innerWidth}});
console.log(w,u,JSON.stringify(r));}
await p.close();}await b.close();})();
