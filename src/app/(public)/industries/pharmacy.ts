function contrast(hex:string) {
  const [r,g,b] = [1,3,5].map(i=>{
    const n = parseInt(hex.slice(i,i+2),16)/255;
    return n<=0.04045?n/12.92:((n+0.055)/1.055)**2.4;
  });
  return r*.2126+g*.7152+b*.0722>.179?"#071616":"#fff";
}

export function pharmacy(photo:string, brand:string, accent:string) {
  return `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pharmico • Neighbourhood pharmacy</title>
<style>
:root{--brand:${brand};--on:${contrast(brand)};--accent:${accent};--btn:${contrast(accent)};--ink:color-mix(in srgb,var(--brand) 40%,#071616);--paper:color-mix(in srgb,var(--brand) 4%,white);--photo:url("${photo}")}
*{box-sizing:border-box}body{margin:auto;max-width:1360px;color:var(--ink);font:15px/1.45 Arial,sans-serif;background:white}button,input{font:inherit;color:inherit}button,a{cursor:pointer;transition:background .2s,transform .2s}button{background:none;border:0;padding:0}button:hover{transform:translateY(-2px)}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}h1,h2,h3,p{margin:0}h1,h2{line-height:1.08;letter-spacing:-.045em}h2{font-size:clamp(26px,3.5vw,44px)}h3{font-size:17px;line-height:1.2}small{font-size:12px}
.band,header,footer,details[open],.tinted{background:var(--brand);color:var(--on)}.band{text-align:center;font-size:12px;padding:8px;background:color-mix(in srgb,var(--brand) 94%,var(--on))}header,footer,.row,.between,.tools{display:flex;align-items:center;gap:14px}header,footer,.between{justify-content:space-between}header{padding:18px 3%;border-radius:0 0 24px 24px}.logo{font-size:25px;font-weight:750;letter-spacing:-1px}.logo b{color:var(--accent)}#search{display:flex;align-items:center;flex:1;max-width:510px;background:white;border-radius:40px;padding:0 16px;color:#123632}input{width:0;flex:1;border:0;background:transparent;padding:12px 0;font-size:14px}svg{width:20px;height:20px;vertical-align:middle;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.circle{width:40px;height:40px;border-radius:100%;border:1px solid;position:relative}.count{position:absolute;top:-6px;right:-5px;background:var(--accent);color:var(--btn);border-radius:30px;min-width:18px;font-size:12px;font-weight:bold}
main{padding:0 3%}nav{display:flex;gap:8px;overflow:auto;padding:14px 0;scrollbar-width:thin}nav button,nav a,.pill,.add{border-radius:40px;padding:10px 17px;white-space:nowrap;font-size:14px;font-weight:600;text-align:center}nav>*{background:var(--paper);flex:auto}nav button:hover,.add:hover,.active{background:var(--brand);color:var(--on)}.pill{display:inline-block;background:var(--accent);color:var(--btn);padding:13px 28px}
.hero{position:relative;overflow:hidden;border-radius:24px;isolation:isolate;min-height:44vw;display:flex;align-items:center;max-height:600px}.copy{width:49%;padding:5% 0 5% 4%;position:relative}.hero h1{font-size:clamp(32px,4.65vw,63px);font-weight:500}.hero p{margin:7% 0;max-width:340px;font-size:clamp(14px,1.55vw,19px)}.sprite{background-image:var(--photo);background-repeat:no-repeat;display:block}.doctor{position:absolute;bottom:0;right:0;width:57%;z-index:-1;}
.doctor{mask-image:none;clip-path:ellipse(65% 100% at 51% 104%)}
.hero{background:linear-gradient(105deg,var(--brand) 46%,color-mix(in srgb,var(--brand) 80%,#023e37))}
.cats,.grid,.steps{display:grid;gap:14px;grid-template-columns:repeat(6,1fr)}.cats{margin:18px 0 42px}.cats button{font-size:clamp(12px,1.6vw,18px);font-weight:bold}.cats i{border-radius:17px;margin-bottom:8px}.cats button[aria-pressed=true] i{outline:3px solid var(--brand)}.grid{grid-template-columns:repeat(4,1fr);row-gap:32px}.between{flex-wrap:wrap;margin-bottom:23px}.between button{text-decoration:underline}.item{position:relative}.product{border-radius:18px;margin-bottom:12px;background-color:#f6f6f4;overflow:hidden;padding:12%}.product i{transition:transform .3s}.item:hover i{transform:scale(1.05)}.fav{position:absolute;right:9px;top:10px;background:white;border-radius:50%;width:34px;height:34px}.fav[aria-pressed=true] svg{fill:#cf4564;stroke:#cf4564}.badge{position:absolute;top:13px;left:10px;background:#ffd6c8;color:#34211a;border-radius:25px;font-size:11px;font-weight:bold;padding:4px 8px}.item h3{margin:6px 0}.item small{display:block;opacity:.8}.add{border:1px solid;padding:7px 16px;margin-top:10px;font-size:13px}#shop{scroll-margin-top:20px}.spot{display:grid;grid-template-columns:1fr 1fr;gap:5%;align-items:center;margin:65px 0}.spot i,.steps i{border-radius:18px}.spot p{margin:18px 0}.spot small{display:block;font-weight:bold;text-transform:uppercase;letter-spacing:2px;margin-bottom:14px}.steps{grid-template-columns:repeat(3,1fr);margin:25px 0 55px}.steps article,section#faq{background:var(--paper);border-radius:20px;padding:16px}.steps h3{margin:15px 0 8px}.steps p,details p{font-size:14px}#faq{text-align:center;padding:5%}details{max-width:760px;margin:10px auto;text-align:left;background:white;padding:18px;border-radius:14px}summary{cursor:pointer;font-weight:600}details p{margin-top:10px}footer{border-radius:22px 22px 0 0;margin-top:36px;padding:4%;flex-wrap:wrap}
dialog{border:0;border-radius:22px;color:var(--ink);width:min(430px,92vw);padding:24px}dialog::backdrop{background:#0b232891}dialog .row{padding:14px 0;border-bottom:1px solid #ddd}dialog .row strong{flex:1}dialog .row button{font-size:21px;width:30px;background:var(--paper);border-radius:50%}dialog p{margin:20px 0}
@media(min-width:1360px){.hero{min-height:596px}}
@media(max-width:850px){.location{display:none}.grid{grid-template-columns:repeat(3,1fr)}.copy{width:50%}.hero p{font-size:14px}}
@media(max-width:680px){header{flex-wrap:wrap;gap:10px}#search{flex-basis:100%;order:3;max-width:none}.tools{gap:10px}.hero{display:block}.hero h1{font-size:clamp(30px,8vw,44px)}.copy{width:auto;padding:7% 7% 0}.hero p{margin:14px 0}.doctor{position:relative;width:89%;margin:-2% auto 0;mask-image:none}.cats{grid-template-columns:repeat(3,1fr);margin-bottom:28px}.grid{grid-template-columns:repeat(2,1fr);gap:24px 10px}.item h3{font-size:15px}.badge{font-size:10px;top:6px;left:5px}.fav{right:5px;top:5px;width:28px;height:28px}.spot,.steps{grid-template-columns:1fr;gap:18px}.spot{margin:35px 0}.steps article{display:grid;grid-template-columns:32% 1fr;column-gap:12px;align-items:center}.steps i{grid-row:span 2}.steps h3{margin:0}.steps p{font-size:13px}.between{gap:8px}.logo{font-size:23px}footer{flex-direction:column;padding:28px}.circle{width:36px;height:36px}}
</style>
<body id="top">
<svg style="position:absolute;width:0;height:0" aria-hidden="true"><symbol id="heart" viewBox="0 0 24 24"><path d="M12 21 3 12C-3 5 7-1 12 6 17-1 27 5 21 12Z"/></symbol></svg>
<div class="band">Free local delivery on orders over ₹500</div>
<header><a class="logo" href="#top"><b>✚</b> Pharmico</a><small class="location">Store pickup<br><strong>New Delhi</strong></small>
<div role="search" id="search"><input aria-label="Search products" type="search" placeholder="Search vitamins, first aid and more…"><button aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button></div>
<div class="tools"><button class="circle" id="saved" aria-label="Show favourites"><svg><use href="#heart"/></svg><span class="count"></span></button>
<button class="circle" id="basket" aria-label="Open basket"><svg viewBox="0 0 24 24"><path d="M2 9h20l-3 11H5L2 9ZM6 9l4-6m8 6-4-6m-4 10v3m4-3v3"/></svg><span class="count"></span></button></div></header>
<main><nav><button data-filter="All">All products</button><button data-filter="Under ₹500">Under ₹500</button><button data-filter="Best sellers">Best sellers</button><button data-filter="New arrivals">New arrivals</button><a href="#pickup">Store pickup</a><a href="#faq">FAQs ↗</a></nav>
<div class="hero tinted"><div class="copy"><h1>Everyday care,<br>made simple.</h1><p>Find your family’s favourites, from first aid to baby care, in one local pharmacy.</p><button class="pill" data-filter="All">Shop all &nbsp; →</button></div><div class="doctor"></div></div>
<div class="cats"></div>
<section id="shop"><div class="between"><h2 id="heading">Featured this month</h2><button id="reset" hidden>Show all products</button></div><div class="grid"></div><p id="empty" aria-live="polite"></p></section>
<div class="spot"><div id="feature"></div><div><small>In the spotlight</small><h2>Glow Stories</h2><p>Explore the wellness collection. View the range and compare pack sizes and prices.</p><button class="pill" data-filter="Vitamins">Browse vitamins →</button></div></div>
<h2 id="pickup">From shelf to doorstep</h2><div class="steps"></div>
<section id="faq"><h2>Frequently asked questions</h2>
<details open><summary>Can I order through this store?</summary><p>This is a demonstration. Try the basket and quantity controls without placing a real order.</p></details>
<details><summary>How would pickup work?</summary><p>The store would confirm availability and send you a collection time before you travel.</p></details>
<details><summary>Where do I send a prescription?</summary><p>This preview doesn’t accept prescriptions or personal information. Contact your local pharmacy directly.</p></details></section></main>
<footer><a class="logo" href="#top">✚ Pharmico</a><a href="#shop">Products</a><a href="#pickup">Store pickup</a><a href="#faq">FAQs</a><small>Demo storefront · Sample prices</small></footer>
<dialog><div class="between"><h2>Your basket</h2><button id="close">Close</button></div><div id="lines"></div><p id="total"></p><small>Preview only · No orders or payments</small></dialog>
<script>
const $=s=>document.querySelector(s);
function picture(x,y,w,h){
 return '<i aria-hidden="true" class="sprite" style="aspect-ratio:'+w+'/'+h+';background-size:'+102400/w+'% auto;background-position:'+100*x/(1024-w)+'% '+100*y/(5138-h)+'%"></i>';
}
$('.doctor').innerHTML=picture(438,197,496,390);
$('#feature').innerHTML=picture(80,2204,424,378);
const categories=['Everyday','Vitamins','First aid','Personal care','Women’s care','Baby care'];
$('.cats').innerHTML=categories.map((name,i)=>'<button data-filter="'+name+'">'+picture(80+i*147.4,606,128,128)+name+'</button>').join('');
$('.steps').innerHTML=[
 ['Choose your items','Browse the range and save favourites for later.'],
 ['Check availability','Your pharmacy checks stock before confirming.'],
 ['Choose pickup or delivery','Collect in store or arrange a local delivery.']
].map(([title,text],i)=>'<article>'+picture(172+i*242,3250,201,183)+'<h3>'+title+'</h3><p>'+text+'</p></article>').join('');
const products=[
 ['Stress Less gummies',1,449,'60 gummies',110,904],
 ['Fresh mint mouthwash',0,225,'250 ml',330,904],
 ['Organic snack duo',5,359,'2 packs',549,905],
 ['Prenatal multivitamin',4,699,'60 capsules',770,904],
 ['Daily prebiotic',4,549,'30 capsules',110,1283],
 ['Travel first aid kit',2,399,'Compact kit',330,1283],
 ['Baby diapers',5,325,'Small · 20 pack',552,1283],
 ['Sleep support',1,629,'30 capsules',772,1283],
 ['Tongue scraper',3,179,'Stainless steel',110,2788],
 ['Cordless water flosser',0,2499,'Travel size',330,2788],
 ['Baby wipes',5,199,'56 wipes',551,2788],
 ['Daily body wash',3,349,'250 ml',770,2788]
];
const likes=new Set(),cart=new Map();
let filter='All',query='';
function render(){
 let html='';
 products.forEach(([name,category,price,size,x,y],i)=>{
 const label=categories[category];
 const visible=filter==='All'||filter===label||(filter==='Under ₹500'&&price<500)||(filter==='Best sellers'&&[1,2,5,7].includes(i))||(filter==='New arrivals'&&[0,3,6].includes(i))||(filter==='Favourites'&&likes.has(i));
 if(!visible||!(name+' '+label+' '+size).toLowerCase().includes(query.toLowerCase()))return;
 html+='<article class="item"><div class="product" style="'+(i>=8?'background:#fff8f1':'')+'">'+picture(x,y+4,148,153)+'</div>'+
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
