const {chromium}=require('playwright');
const goto=async(p,url)=>{ try{ await p.goto(url,{waitUntil:'load',timeout:45000}); }catch(e){ console.log('goto warn',url,e.message); await p.waitForTimeout(1500);} };
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:1440,height:900}});
const p=await ctx.newPage();
await goto(p,'https://fu-xu-ry.com/product/fuxury-third-eye-onyx-bracelet/');
await p.waitForLoadState('networkidle').catch(()=>{});
const sel=await p.$('select[name*="attribute"], table.variations select');
if(sel){ const opts=await sel.evaluate(e=>[...e.options].map(o=>o.value).filter(Boolean)); if(opts.length){ await sel.selectOption(opts[0]); await p.waitForTimeout(600);} }
const btn=await p.$('button.single_add_to_cart_button, .single_add_to_cart_button');
if(btn){ await btn.click({timeout:10000}).catch(e=>console.log('click err',e.message)); await p.waitForTimeout(3000); }
await p.screenshot({path:'product-after-addcart.png'});
await goto(p,'https://fu-xu-ry.com/cart/');
await p.waitForLoadState('networkidle').catch(()=>{});
await p.screenshot({path:'cart-with-item.png',fullPage:true});
await goto(p,'https://fu-xu-ry.com/checkout/');
await p.waitForLoadState('networkidle').catch(()=>{});
await p.waitForTimeout(1200);
console.log('checkout url', p.url());
await p.screenshot({path:'checkout-desktop-full.png',fullPage:true});
await ctx.close();

const ctx2=await b.newContext({viewport:{width:390,height:844}});
const p2=await ctx2.newPage();
await goto(p2,'https://fu-xu-ry.com/product/fuxury-third-eye-onyx-bracelet/');
await p2.waitForLoadState('networkidle').catch(()=>{});
const sel2=await p2.$('select[name*="attribute"], table.variations select');
if(sel2){ const opts=await sel2.evaluate(e=>[...e.options].map(o=>o.value).filter(Boolean)); if(opts.length){ await sel2.selectOption(opts[0]); await p2.waitForTimeout(600);} }
const btn2=await p2.$('button.single_add_to_cart_button, .single_add_to_cart_button');
if(btn2){ await btn2.click({timeout:10000}).catch(e=>console.log('m click err',e.message)); await p2.waitForTimeout(3000); }
await goto(p2,'https://fu-xu-ry.com/checkout/');
await p2.waitForLoadState('networkidle').catch(()=>{});
await p2.waitForTimeout(1200);
await p2.screenshot({path:'checkout-mobile-full.png',fullPage:true});
await ctx2.close();
await b.close();
})();
