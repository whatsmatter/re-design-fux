const {chromium}=require('playwright');
const pages=[
 ['category','https://fu-xu-ry.com/product-category/tops/'],
 ['product','https://fu-xu-ry.com/product/fuxury-third-eye-onyx-bracelet/'],
 ['cart','https://fu-xu-ry.com/cart/'],
 ['checkout','https://fu-xu-ry.com/checkout/'],
];
(async()=>{const b=await chromium.launch();
for(const [n,url] of pages){
 for(const [vn,w,h] of [['desktop',1440,900],['mobile',390,844]]){
  const p=await b.newPage({viewport:{width:w,height:h}});
  const t=Date.now();
  try{ await p.goto(url,{waitUntil:'networkidle',timeout:45000}); }catch(e){console.log(n,vn,'goto-err',e.message);}
  console.log(n,vn,'load ms',Date.now()-t,'url',p.url());
  await p.waitForTimeout(800);
  await p.screenshot({path:`${n}-${vn}-fold.png`});
  if(n!=='product'){ await p.screenshot({path:`${n}-${vn}-full.png`,fullPage:true}); }
  await p.close();
 }
}
await b.close();
})();
