const {chromium}=require('playwright');
const green=/rgb\(131, 183, 53\)|rgb\(116, 163, 47\)|rgb\(251, 188, 52\)|rgb\(77, 172, 153\)/;
(async()=>{
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});
const p=await ctx.newPage();
const go=async u=>{try{await p.goto(u,{waitUntil:'load'});}catch(e){} await p.waitForTimeout(2500);};
const scan=async name=>{
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}scrollTo(0,0);});
 const r=await p.evaluate(g=>{const re=new RegExp(g);const out={};
  document.querySelectorAll('body *').forEach(e=>{const cs=getComputedStyle(e);for(const k of ['color','backgroundColor','borderTopColor','fill','stroke']){const v=cs[k];if(v&&re.test(v)){const key=k+':'+v+' '+e.tagName+'.'+String(e.className).split(' ')[0];out[key]=(out[key]||0)+1;}}});
  const logo=[...document.querySelectorAll('footer img')].map(i=>({src:(i.currentSrc||i.src||'').slice(-40),w:i.naturalWidth,h:Math.round(i.getBoundingClientRect().height)})).slice(0,3);
  return {green:Object.entries(out).slice(0,6),footerImgs:logo,overflowX:document.documentElement.scrollWidth>innerWidth};},green.source);
 console.log(name,JSON.stringify(r));
 await p.screenshot({path:'mob_'+name+'.png',fullPage:true});
};
await go('https://fu-xu-ry.com/');await scan('home');
await go('https://fu-xu-ry.com/product-category/tops/');await scan('category');
await go('https://fu-xu-ry.com/product/fuxury-third-eye-onyx-bracelet/');await scan('product');
await go('https://fu-xu-ry.com/product/fuxury-x-painism-moon-bone-925-key-chain/?add-to-cart=37144');
await go('https://fu-xu-ry.com/cart/');await scan('cart');
await go('https://fu-xu-ry.com/checkout/');await scan('checkout');
await go('https://fu-xu-ry.com/my-account/');await scan('account');
await b.close();})();
