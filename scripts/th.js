const {chromium}=require('playwright');
const TH=/[\u0E00-\u0E7F]/;
(async()=>{const b=await chromium.launch();
for(const [vn,w] of [['d',1440],['m',390]]){const p=await b.newPage({viewport:{width:w,height:900}});
for(const u of ['/']){
await p.goto('https://fu-xu-ry.com'+u+'?nc='+Date.now(),{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
const r=await p.evaluate((src)=>{const re=new RegExp(src);const out=new Set();const wk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=wk.nextNode()){const t=n.textContent.trim();if(t&&re.test(t)&&!['SCRIPT','STYLE','NOSCRIPT'].includes(n.parentElement.tagName))out.add(n.parentElement.className.toString().slice(0,30)+' | '+t.slice(0,70));}
 document.querySelectorAll('[aria-label],[placeholder],[title],input[type=submit]').forEach(e=>['alt','aria-label','placeholder','title'].forEach(a=>{const v=e.getAttribute(a);if(v&&re.test(v))out.add('@'+a+' | '+v.slice(0,70))}));return [...out].slice(0,25)},TH.source);
console.log(vn,u,r.length?JSON.stringify(r,null,0):'none');}
await p.close();}
await b.close();})();
