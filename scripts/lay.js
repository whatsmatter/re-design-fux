const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [name,url] of [['shop','https://fu-xu-ry.com/shop/'],['product','https://fu-xu-ry.com/product/'+process.argv[2]+'/']]){
 for(const [vn,w,h] of [['d',1440,900],['m',390,844]]){
  const p=await b.newPage({viewport:{width:w,height:h}});
  await p.goto(url,{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
  await p.evaluate(()=>{document.querySelectorAll('[class*=cookie],[id*=cookie],[class*=cmplz]').forEach(e=>e.style.display='none')});
  const info=await p.evaluate(()=>({l37304:!!document.querySelector('.elementor-37304'),l37296:!!document.querySelector('.elementor-37296'),l35790:!!document.querySelector('.elementor-35790'),l35795:!!document.querySelector('.elementor-35795'),title:document.title,ow:document.documentElement.scrollWidth>innerWidth}));
  console.log(name,vn,JSON.stringify(info));
  await p.screenshot({path:`lay_${name}_${vn}.png`,fullPage:false});
  await p.close();}}
await b.close();})();
