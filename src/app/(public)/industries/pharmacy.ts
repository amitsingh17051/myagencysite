import { palettes, type Palette } from "./pharmacy-palettes";
import photos from "./pharmacy-assets";

import { products, categories } from "@/app/templates/wellora/data/pharmacy";

export function pharmacy(theme: Palette) {
  const [,brand,accent] = palettes[theme];
  return `<!doctype html>
<html lang="en" data-theme="${theme}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Wellora • Neighbourhood pharmacy</title>
<style>
:root{--brand:${brand};--accent:${accent};--on:white;--btn:#102321;--ink:color-mix(in srgb,var(--brand) 65%,#071616);--paper:color-mix(in srgb,var(--brand) 5%,white)}
*{box-sizing:border-box}body{margin:auto;max-width:1360px;color:var(--ink);font:15px/1.45 Arial,sans-serif;background:white}button,input{font:inherit;color:inherit}button,a{cursor:pointer;transition:background .2s,transform .2s}button{background:none;border:0;padding:0}button:hover{transform:translateY(-2px)}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}h1,h2,h3,p{margin:0}h1,h2{line-height:1.08;letter-spacing:-.045em}h2{font-size:clamp(26px,3.5vw,44px)}h3{font-size:17px;line-height:1.2}small{font-size:12px}
.band,header,footer,details[open],.tinted{background:var(--brand);color:var(--on)}.band{text-align:center;font-size:12px;padding:8px;background:color-mix(in srgb,var(--brand) 94%,var(--on))}header,footer,.row,.between,.tools{display:flex;align-items:center;gap:14px}header,footer,.between{justify-content:space-between}header{padding:18px 3%;border-radius:0 0 24px 24px}.logo{font-size:25px;font-weight:750;letter-spacing:-1px}.logo b{color:var(--accent)}#search{display:flex;align-items:center;flex:1;max-width:510px;background:white;border-radius:40px;padding:0 16px;color:#123632}input{width:0;flex:1;border:0;background:transparent;padding:12px 0;font-size:14px}svg{width:20px;height:20px;vertical-align:middle;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.circle{width:40px;height:40px;border-radius:100%;border:1px solid;position:relative}.count{position:absolute;top:-6px;right:-5px;background:var(--accent);color:var(--btn);border-radius:30px;min-width:18px;font-size:12px;font-weight:bold}
main{padding:0 3%}nav{display:flex;gap:8px;overflow:auto;padding:14px 0;scrollbar-width:thin}nav button,nav a,.pill,.add{border-radius:40px;padding:10px 17px;white-space:nowrap;font-size:14px;font-weight:600;text-align:center}nav>*{background:var(--paper);flex:auto}nav button:hover,.add:hover,.active{background:var(--brand);color:var(--on)}.pill{display:inline-block;background:var(--accent);color:var(--btn);padding:13px 28px}

.hero{border-radius:26px;overflow:hidden;display:grid;grid-template-columns:46% 54%;isolation:isolate}
.copy{padding:12% 0 12% 10%;align-self:center;z-index:1}
.copy small{display:block;font-weight:700;text-transform:uppercase;letter-spacing:.14em;color:var(--accent);margin-bottom:20px}
.hero h1{font-size:clamp(32px,5.4vw,74px);font-weight:550;line-height:1.02}
.hero p{max-width:340px;margin:24px 0;font-size:clamp(14px,1.5vw,19px)}
.portrait{position:relative;margin-left:-14%}
.portrait img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% top;mask-image:linear-gradient(90deg,transparent,black 36%)}
.cats{margin:20px 0 42px;display:grid;grid-template-columns:repeat(6,1fr);gap:12px}
.cats button{display:grid;place-items:center;gap:10px;padding:16px 0;font-weight:bold;border-radius:16px;background:var(--paper);font-size:clamp(12px,1.5vw,17px)}
.cats img{height:clamp(64px,8vw,104px);width:95%;object-fit:contain;mix-blend-mode:multiply}
.cats button[aria-pressed=true]{outline:2px solid var(--brand)}
.grid,.steps{display:grid;gap:16px;grid-template-columns:repeat(4,minmax(0,1fr));row-gap:34px}
.product{background:#faf7f4;margin-bottom:16px;border-radius:20px;padding:13%}
.product img{aspect-ratio:1;width:100%;object-fit:contain;mix-blend-mode:multiply;display:block;transition:transform .3s}
.item:hover img{transform:scale(1.055)}
.between{flex-wrap:wrap;margin-bottom:23px}.between button{text-decoration:underline}.item{position:relative}.fav{position:absolute;right:9px;top:10px;background:white;border-radius:50%;width:34px;height:34px}.fav[aria-pressed=true] svg{fill:#cf4564;stroke:#cf4564}.badge{position:absolute;top:13px;left:10px;background:#ffd6c8;color:#34211a;border-radius:25px;font-size:11px;font-weight:bold;padding:4px 8px}.item h3{margin:6px 0}.item small{display:block;opacity:.8}.add{border:1px solid;padding:7px 16px;margin-top:10px;font-size:13px}#shop{scroll-margin-top:20px}
.spot{background:var(--brand);color:white;border-radius:22px;margin:55px 0;padding:4%;display:flex;align-items:center;gap:24px;justify-content:space-between;flex-wrap:wrap}
.spot small{display:block;margin-bottom:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}
.steps{grid-template-columns:repeat(3,1fr);margin:24px 0 56px}
.steps article{padding:26px;background:var(--paper);border-radius:20px}
.steps strong{display:inline-grid;place-items:center;background:var(--accent);color:var(--btn);width:38px;height:38px;border-radius:50%}
.steps h3{margin:20px 0 10px}
section#faq{background:var(--paper);border-radius:22px}
.steps p,details p{font-size:14px}#faq{text-align:center;padding:5%}details{max-width:760px;margin:10px auto;text-align:left;background:white;padding:18px;border-radius:14px}summary{cursor:pointer;font-weight:600}details p{margin-top:10px}footer{border-radius:22px 22px 0 0;margin-top:36px;padding:4%;flex-wrap:wrap}
dialog{border:0;border-radius:22px;color:var(--ink);width:min(430px,92vw);padding:24px}dialog::backdrop{background:#0b232891}dialog .row{padding:14px 0;border-bottom:1px solid #ddd}dialog .row strong{flex:1}dialog .row button{font-size:21px;width:30px;background:var(--paper);border-radius:50%}dialog p{margin:20px 0}

@media(max-width:850px){.location{display:none}.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:680px){
header{flex-wrap:wrap;gap:10px}#search{flex-basis:100%;order:3;max-width:none}.tools{gap:10px}
.hero{display:flex;flex-direction:column-reverse}.hero h1{font-size:clamp(34px,9vw,48px)}
.copy{padding:0 7% 7%;width:100%;margin-top:-24px}.hero p{margin:14px 0}.copy small{margin-bottom:12px}
.portrait{aspect-ratio:2.1;width:100%;margin:0}.portrait img{mask-image:linear-gradient(black 55%,transparent)}
.cats{grid-template-columns:repeat(3,1fr);margin-bottom:28px;gap:8px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 10px}
.item h3{font-size:15px}.badge{font-size:10px;top:6px;left:5px}.fav{right:5px;top:5px;width:28px;height:28px}
.spot{padding:25px}.steps{grid-template-columns:1fr;gap:10px}.steps article{padding:18px}.steps h3{margin:8px 0}
.between{gap:8px}.logo{font-size:23px}footer{flex-direction:column;padding:28px}.circle{width:36px;height:36px}}

:root{--gutter:clamp(18px,5vw,128px)}
body{max-width:none;margin:0;width:100%}
main{padding:36px var(--gutter) 0}
.band,header,.store-nav,footer{border-radius:0;padding-inline:var(--gutter)}
.band,.band div,.band a,.band span,.store-nav button,footer span{display:flex;align-items:center;gap:9px}
.band{justify-content:space-between;font-weight:600;background:color-mix(in srgb,var(--brand) 85%,white)}
.band div{gap:28px}
.band svg,footer svg{width:16px;height:16px}
header{gap:4%;padding-block:22px}
.logo{font-size:30px;letter-spacing:-1.5px}
#search{max-width:790px;padding:2px 20px}
.tools{gap:14px}
.circle{border-color:#ffffff65;width:44px;height:44px}
.circle:hover{background:#ffffff20}
.store-nav{position:relative;z-index:5;justify-content:space-between;align-items:center;overflow:visible;padding-block:0;gap:10px;border-bottom:1px solid #0001}
.store-nav>*{flex:none;background:none}
.store-nav a,.store-nav button{padding:19px 0;font-size:14px;font-weight:650;border-radius:0}
.store-nav button:hover{background:none;color:var(--ink)}
.store-nav a:hover,.store-nav button:hover{text-decoration:underline;text-underline-offset:6px}
.store-nav a[href*="budget"]{background:var(--accent);color:var(--btn);padding:7px 17px;border-radius:24px}
.burger,.mobile-order{display:none}
.department{position:relative}
.drop{display:grid;position:absolute;left:0;top:100%;min-width:235px;background:white;box-shadow:0 12px 32px #001b2326;padding:10px;border-radius:0 0 16px 16px}
.drop a{padding:12px 15px;text-align:left}
.drop a:hover{background:var(--paper)}
.hero{margin:-36px calc(-1 * var(--gutter)) 0;border-radius:0;min-height:clamp(410px,37vw,700px);grid-template-columns:47% 53%}
.copy{padding:clamp(54px,5vw,120px) 0 clamp(54px,5vw,120px) var(--gutter)}
.hero h1{font-size:clamp(42px,5.1vw,102px);font-weight:650;line-height:1.06}
.hero p{max-width:36ch;line-height:1.6}
.hero .pill{padding:15px 30px}
.portrait{margin-left:-8%}
.portrait img{object-position:50% 25%;mask-image:linear-gradient(to right,transparent,black 30%)}
.category-title{margin:46px 0 22px}
.category-title h2{font-size:clamp(25px,2.5vw,44px)}
.category-title a{font-weight:600;font-size:14px}
.cats{gap:1.2vw}
.cats a{padding:20px 0}
.cats img,.product img{mask-image:radial-gradient(ellipse 68% 68%,black 62%,transparent 100%)}
footer{display:block;text-align:left;background:var(--brand);margin-top:70px;padding-block:60px 24px}
.footgrid{display:grid;grid-template-columns:1.6fr 1fr 1.1fr 1.2fr;gap:4vw}
.footgrid section{display:flex;flex-direction:column;align-items:flex-start;gap:13px;font-size:14px}
.footgrid p{max-width:32ch;line-height:1.8;opacity:.84}
.footgrid h3{color:var(--accent);margin-bottom:9px}
.footgrid .pill{margin-top:8px}
.footgrid small{opacity:.78}
.legal{margin-top:44px;border-top:1px solid #ffffff42;padding-top:22px;display:flex;align-items:center;gap:28px;font-size:13px;flex-wrap:wrap}
.legal span{margin-right:auto}
.information{display:grid;grid-template-columns:1.6fr 1fr;gap:8vw;align-items:start;padding-block:3vw}
.information h1{font-size:clamp(40px,5vw,84px);font-weight:700;margin:24px 0 12px}
.information p{line-height:1.8;margin:10px 0}
.information section{border-top:1px solid #0002;margin-top:24px;padding-top:24px}
.information aside,.information details:not([open]){background:var(--paper)}
.information aside{border-radius:24px;overflow:hidden;padding-bottom:20px}
.information aside a,.information aside h3{display:block;padding:10px 28px}
.information aside h3{margin-top:12px}
.information .pill{margin-top:20px}
@media(max-width:1120px){
.store-nav a,.store-nav button{font-size:12px}
.footgrid{grid-template-columns:1.3fr 1fr 1fr 1.3fr;gap:2vw}
}
@media(max-width:960px){
.burger,.mobile-order{display:block}
.store-nav{display:none}
.store-nav.expanded{display:grid;grid-template-columns:1fr 1fr;gap:0;padding-block:14px}
.department{grid-column:1/-1}
.drop{position:static;box-shadow:none;grid-template-columns:1fr 1fr;background:var(--paper)}
.store-nav a,.store-nav button{font-size:14px;text-align:left;padding:12px 0}
.store-nav a[href*="budget"]{background:none;padding:12px 0;color:inherit}
.footgrid{grid-template-columns:1fr 1fr;gap:34px}
header{gap:14px}
.tools{gap:8px}
.circle{height:36px;width:36px}
.logo{font-size:24px}
.information{grid-template-columns:1fr}
}
@media(max-width:680px){
.band{justify-content:center;font-size:11px}
.band div{display:none}
header{padding-block:14px;gap:10px}
header .logo{margin-right:auto;font-size:22px}
.tools{gap:6px}
.circle{height:32px;width:32px}
.tools svg{width:17px;height:17px}
#search{padding:0 15px}
.hero{min-height:0}
.portrait{margin:0;aspect-ratio:2}
.portrait img{mask-image:linear-gradient(black 55%,transparent)}
.hero .copy{padding:0 var(--gutter) 34px;margin-top:-18px}
.hero h1{font-size:clamp(36px,9.5vw,56px)}
.hero p{font-size:14px}
.category-title{margin:28px 0 15px}
.category-title a{font-size:12px}
.cats{gap:8px}
.cats a{padding:12px 0}
footer{padding-block:35px 20px}
.footgrid{column-gap:14px}
.footgrid section{font-size:13px}
.footgrid section:first-child,.footgrid section:last-child{grid-column:1/-1}
.legal{gap:14px;font-size:12px}
.legal span{width:100%}
}

body{font:15px/1.5 Arial,sans-serif}
.band{justify-content:center}
main{padding-top:0}
.hero{margin-top:0}
.store-nav{margin:0 calc(-1 * var(--gutter))}
.store-nav a,.store-nav button{width:auto}
.footgrid button{color:white;text-align:left}
.footgrid button:hover{text-decoration:underline}
@media(max-width:960px){.store-nav button,.store-nav a{display:block}.burger{font-size:22px}}
</style>
<body id="top">
<svg style="position:absolute;width:0;height:0" aria-hidden="true"><symbol id="heart" viewBox="0 0 24 24"><path d="M12 21 3 12C-3 5 7-1 12 6 17-1 27 5 21 12Z"/></symbol></svg>
<div class="band">Free local delivery on orders over ₹500</div>
<header><button class="burger" aria-label="Menu" aria-expanded="false">☰</button><a class="logo" href="#top"><b>✚</b> Wellora</a><small class="location">Store pickup<br><strong>New Delhi</strong></small>
<div role="search" id="search"><input aria-label="Search products" type="search" placeholder="Search vitamins, first aid and more…"><button aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button></div>
<div class="tools"><button class="circle" id="saved" aria-label="Show favourites"><svg><use href="#heart"/></svg><span class="count"></span></button>
<button class="circle" id="basket" aria-label="Open basket"><svg viewBox="0 0 24 24"><path d="M2 9h20l-3 11H5L2 9ZM6 9l4-6m8 6-4-6m-4 10v3m4-3v3"/></svg><span class="count"></span></button></div></header>
<main><nav class="store-nav"><a href="#top">Home</a><button data-filter="All">All products</button><button data-filter="Under ₹500">Under ₹500</button><button data-filter="Best sellers">Best sellers</button><button data-filter="New arrivals">New arrivals</button><a href="#pickup">Store pickup</a><a href="#faq">Help centre</a><a href="#contact">Contact</a></nav>
<div class="hero tinted"><div class="copy"><small>Your local pharmacy</small><h1>Everyday care,<br>made simple.</h1><p>Find your family’s favourites, from first aid to baby care, in one local pharmacy.</p><button class="pill" data-filter="All">Shop all &nbsp; →</button></div><div class="portrait"><img src="${photos[0]}" alt="Pharmacist at the counter"></div></div>
<div class="between category-title"><h2>Shop by category</h2><button data-filter="All">All products →</button></div><div class="cats"></div>
<section id="shop"><div class="between"><h2 id="heading">Featured this month</h2><button id="reset" hidden>Show all products</button></div><div class="grid"></div><p id="empty" aria-live="polite"></p></section>
<section class="spot"><div><small>Everyday essentials</small><h2>Find favourites under ₹500</h2></div><button class="pill" data-filter="Under ₹500">Explore the range →</button></section>
<h2 id="pickup">From shelf to doorstep</h2><div class="steps"></div>
<section id="faq"><h2>Frequently asked questions</h2>
<details open><summary>Can I order through this store?</summary><p>This is a demonstration. Try the basket and quantity controls without placing a real order.</p></details>
<details><summary>How would pickup work?</summary><p>The store would confirm availability and send you a collection time before you travel.</p></details>
<details><summary>Where do I send a prescription?</summary><p>This preview doesn’t accept prescriptions or personal information. Contact your local pharmacy directly.</p></details></section></main>
<footer id="contact"><div class="footgrid">
<section><a href="#top" class="logo"><b>✚</b> Wellora</a><p>Everyday essentials for the whole family, from first aid to baby care. Explore our New Delhi pharmacy from home.</p><a href="#shop" class="pill">Browse the store →</a></section>
<section><h3>Shop</h3>${categories.map(c=>'<button data-filter="'+c+'">'+c+'</button>').join('')}</section>
<section><h3>Customer care</h3><a href="#pickup">Delivery &amp; pickup</a><a href="#faq">Help centre</a><button data-filter="Favourites">Saved items</button><button data-filter="Under ₹500">Under ₹500</button></section>
<section><h3>Visit Wellora</h3><span>New Delhi, India</span><span>Daily · 9 am – 9 pm</span><span>care@wellora.example</span><small>Sample store details</small></section></div>
<div class="legal"><span>© 2026 Wellora · Demo store</span><a href="#top">Back to top ↑</a></div></footer>
<dialog><div class="between"><h2>Your basket</h2><button id="close">Close</button></div><div id="lines"></div><p id="total"></p><small>Preview only · No orders or payments</small></dialog>
<script>
const $=s=>document.querySelector(s);
$('.burger').onclick=()=>$('.burger').setAttribute('aria-expanded',String($('nav').classList.toggle('expanded')));
$('nav').onclick=()=>{$('nav').classList.remove('expanded');$('.burger').setAttribute('aria-expanded','false')};
const palettes=${JSON.stringify(palettes)};
window.addEventListener('message',event=>{
 if(window===parent||event.source!==parent||event.data?.type!=='pharmacy.palette')return;
 const key=event.data.key;
 if(typeof key!=='string'||!Object.hasOwn(palettes,key))return;
 const root=document.documentElement;
 root.dataset.theme=key;
 root.style.setProperty('--brand',palettes[key][1]);
 root.style.setProperty('--accent',palettes[key][2]);
});
const images=${JSON.stringify(photos.slice(1))};
const categories=${JSON.stringify(categories)};
const products=${JSON.stringify(products)};
$('.cats').innerHTML=categories.map((name,i)=>{
 const index=products.findIndex(item=>item[1]===i);
 return '<button data-filter="'+name+'"><img loading="lazy" decoding="async" src="'+images[index]+'" alt="">'+name+'</button>';
}).join('');
$('.steps').innerHTML=[
 ['Choose your items','Browse the range and save favourites for later.'],
 ['Check availability','Your pharmacy checks stock before confirming.'],
 ['Choose pickup or delivery','Collect in store or arrange a local delivery.']
].map(([title,text],i)=>'<article><strong>0'+(i+1)+'</strong><h3>'+title+'</h3><p>'+text+'</p></article>').join('');
const likes=new Set(),cart=new Map();
let filter='All',query='';
function render(){
 let html='';
 products.forEach(([name,category,price,size],i)=>{
 const label=categories[category];
 const visible=filter==='All'||filter===label||(filter==='Under ₹500'&&price<500)||(filter==='Best sellers'&&[1,2,5,7].includes(i))||(filter==='New arrivals'&&[0,3,6].includes(i))||(filter==='Favourites'&&likes.has(i));
 if(!visible||!(name+' '+label+' '+size).toLowerCase().includes(query.toLowerCase()))return;
 html+='<article class="item"><div class="product"><img loading="lazy" decoding="async" src="'+images[i]+'" alt=""></div>'+
 ([0,3,6].includes(i)?'<span class="badge">New</span>':'')+
 '<button class="fav" data-like="'+i+'" aria-pressed="'+likes.has(i)+'" aria-label="Favourite '+name+'"><svg><use href="#heart"/></svg></button>'+
 '<strong>₹'+price+'</strong><h3>'+name+'</h3><small>'+size+'</small><button class="add" data-add="'+i+'">Add to basket +</button></article>';
 });
 $('.grid').innerHTML=html;
 $('#saved span').textContent=likes.size||'';
 $('#empty').textContent=html?'':filter==='Favourites'?'Tap a heart to save a product.':'No matching products. Try another search.';
 $('#heading').textContent=query?'Results for “'+query+'”':filter==='All'?'Featured this month':filter;
 $('#reset').hidden=filter==='All'&&!query;
 document.querySelectorAll('.cats button,nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter&&!query)));
}
function browse(name,term=''){
 filter=name;query=term;$('input').value=term;render();$('#shop').scrollIntoView();
}
function basket(){
 let sum=0,count=0,html='';
 cart.forEach((n,i)=>{
 const [name,,price]=products[i];sum+=price*n;count+=n;
 html+='<div class="row"><strong>'+name+'<br>₹'+price*n+'</strong><button aria-label="Remove one '+name+'" data-minus="'+i+'">−</button>'+n+'<button aria-label="Add one '+name+'" data-add="'+i+'">+</button></div>';
 });
 $('#lines').innerHTML=html;
 $('#basket span').textContent=count||'';
 $('#total').textContent=count?'Subtotal · ₹'+sum:'Your basket is empty.';
 if(!$('dialog').open)$('dialog').showModal();
}
function searchProducts(){browse('All',$('input').value.trim())}
$('#search button').onclick=searchProducts;
$('input').onkeydown=e=>{if(e.key==='Enter')searchProducts()};
$('#saved').onclick=()=>browse('Favourites');
$('#reset').onclick=()=>browse('All');
$('#basket').onclick=basket;
$('#close').onclick=()=>$('dialog').close();
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const {filter,add,minus,like}=b.dataset;
 if(filter)browse(filter);
 if(like!==undefined){if(likes.has(+like))likes.delete(+like);else likes.add(+like);render()}
 if(add!==undefined||minus!==undefined){
   const i=Number(add??minus),n=(cart.get(i)||0)+(add!==undefined?1:-1);
   if(n>0)cart.set(i,n);else cart.delete(i);basket();
 }
});
render();
</script></body></html>`;
}
