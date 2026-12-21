const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
// recheck category page with scroll
let p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://fu-xu-ry.com/product-category/tops/',{waitUntil:'networkidle',timeout:45000});
const h=await p.evaluate(()=>document.body.scrollHeight);
for(let y=0;y<h;y+=500){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(350);}
await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const imgs=[...document.querySelectorAll('.wd-product img, .product-grid-item img, .products img')];
return {count:imgs.length, bad:imgs.filter(i=>i.complete&&i.naturalWidth===0).map(i=>i.src.slice(0,90))}});
console.log('category img check', JSON.stringify(r));
await p.screenshot({path:'category-rescroll-full.png',fullPage:true});
await p.close();

// add to cart then checkout
p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://fu-xu-ry.com/?add-to-cart=36147',{waitUntil:'networkidle',timeout:30000}).catch(e=>console.log('addcart err',e.message));
console.log('after add cart url', p.url());
await p.close();
await b.close();
})();
