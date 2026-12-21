const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1440,height:1400}});
await p.goto('https://fu-xu-ry.com/checkout/',{waitUntil:'load',timeout:45000}).catch(e=>console.log('warn',e.message));
await p.waitForTimeout(2000);
const r=await p.evaluate(()=>{
 const createAccChk=document.querySelector('#createaccount');
 const guestNotice=[...document.querySelectorAll('*')].find(e=>e.textContent&&e.textContent.includes('guest')&&e.children.length<3);
 const paymentBox=document.querySelector('#payment, .woocommerce-checkout-payment');
 return {
   hasCreateAccountToggle: !!createAccChk,
   accountFieldAlwaysVisible: !!document.querySelector('#account_username'),
   paymentHTML: paymentBox? paymentBox.innerText.slice(0,500): null,
   paymentMethods: [...document.querySelectorAll('.wc_payment_method, li.payment_method')].map(e=>e.innerText.split('\n')[0]),
 };
});
console.log(JSON.stringify(r,null,1));
await b.close();
})();
