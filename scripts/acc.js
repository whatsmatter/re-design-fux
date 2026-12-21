const {chromium}=require('playwright');
const green=/rgb\(131, 183, 53\)|rgb\(116, 163, 47\)|rgb\(251, 188, 52\)|rgb\(77, 172, 153\)/;
(async()=>{
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1440,height:900}});
const p=await ctx.newPage();
const go=async u=>{try{await p.goto(u,{waitUntil:'load'});}catch(e){} await p.waitForTimeout(2500);};
const scan=async name=>{
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,150));}scrollTo(0,0);});
 const r=await p.evaluate(g=>{const re=new RegExp(g);const out={};
  document.querySelectorAll('body *').forEach(e=>{const cs=getComputedStyle(e);for(const k of ['color','backgroundColor','borderTopColor','fill','stroke']){const v=cs[k];if(v&&re.test(v)){const key=k+':'+v+' '+e.tagName+'.'+String(e.className).split(' ')[0];out[key]=(out[key]||0)+1;}}});
  return Object.entries(out).sort((a,b)=>b[1]-a[1]).slice(0,8);},green.source);
 console.log(name,JSON.stringify(r));
 await p.screenshot({path:'acc_'+name+'.png',fullPage:true});
};
await go('https://fu-xu-ry.com/product-category/tops/');await scan('category');
await go('https://fu-xu-ry.com/product/fuxury-third-eye-onyx-bracelet/');await scan('product');
await go('https://fu-xu-ry.com/product/fuxury-police-zipper-black-hoodie/');
await go('https://fu-xu-ry.com/product/fuxury-x-painism-moon-bone-925-key-chain/?add-to-cart=37144');
await go('https://fu-xu-ry.com/cart/');await scan('cart');
await go('https://fu-xu-ry.com/checkout/');await scan('checkout');
await b.close();})();
