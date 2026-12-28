export const designs = [
  ["healthcare","Willow Clinic","Family care, closer to home.","Talk with a neighbourhood doctor about everyday concerns, routine checks and follow-up care.","Request a visit","Consultations|Weekday appointments for adults and children.","Preventive care|Plan your next routine health check.","Follow-ups|Arrange a review with your doctor.","#075c53","#bfe9d8"],
  ["healthcare","Arc Dental","Make room for your smile.","A calm dental studio for first visits, regular care and treatment planning.","Ask about availability","First visit|An exam and a conversation about your goals.","Cleaning|Book a routine hygiene appointment.","Restoration|Discuss options for repairing a tooth.","#24305f","#c9d6ff"],
  ["real-estate","Courtyard Homes","Find a place to put down roots.","Explore homes across the city and arrange a private viewing with a local advisor.","Plan a viewing","Parkside|2 bedrooms · Balcony · 1,100 sq ft","Lake View|3 bedrooms · Terrace · 1,650 sq ft","The Grove|4 bedrooms · Garden · 2,400 sq ft","#59432f","#edd4a8"],
  ["real-estate","Block Nine","Space for your next move.","Flexible studios and offices for independent teams in the city centre.","Request a tour","Studio 04|Four desks and a private call booth.","Suite 12|Twelve seats with a meeting room.","Floor 3|A dedicated floor for growing teams.","#192e34","#d0ed8a"],
  ["education","Little Lantern","Big ideas start small.","After-school workshops where children build, experiment and share their discoveries.","Ask about classes","Robotics|Build a moving model on Saturdays.","Story lab|Write and illustrate a short book.","Science club|Explore a new experiment every week.","#53348e","#ffdb85"],
  ["education","Loop Academy","Build a portfolio that works.","Learn software engineering in small evening cohorts with guided project reviews.","Get the syllabus","Python|Four weeks of practical programming.","Web apps|Ship a working application in six weeks.","Cloud|Deploy and monitor your first service.","#18254c","#a8e3ff"],
  ["restaurants","Saffron Table","Slow evenings. Shared plates.","Seasonal Indian cooking from the tandoor. Join us for dinner Tuesday through Sunday.","Request a table","Tandoori paneer|Mint chutney and pickled onions · ₹320","Dal makhani|Slow-cooked black lentils · ₹280","Phirni|Saffron, rice and pistachio · ₹160","#722d1c","#ffca83"],
  ["restaurants","Dawn Bakery","Fresh from the oven.","Small batches of bread and pastries baked each morning. Reserve a box for pickup.","Enquire about pickup","Country loaf|Naturally leavened sourdough · ₹240","Butter croissant|Flaky layers with a golden crust · ₹140","Cinnamon roll|Brown sugar and cinnamon · ₹180","#49253a","#ffc2cf"],
  ["e-commerce","Form & Field","Objects for everyday rituals.","A small collection of hand-finished pieces for the home. Ask us about colours and delivery.","Request an order","Stoneware mug|Speckled glaze · ₹690","Linen runner|Natural flax · ₹1,200","Oak tray|Oiled finish · ₹1,850","#354b36","#e1deb1"],
  ["e-commerce","Orbit Supply","Carry less. Go further.","Lightweight essentials for commuting and weekends away. Browse the latest collection.","Check availability","Day pack|18 litre ripstop bag · ₹2,490","Zip pouch|Water-resistant organiser · ₹590","Bottle|Insulated steel, 750 ml · ₹990","#20232c","#f7b78c"],
  ["logistics","Relay Freight","Your next shipment, planned.","Tell our dispatch team the route, load size and pickup window for a tailored freight quote.","Request a quote","City runs|Local pickups for shops and warehouses.","Regional freight|Scheduled routes between distribution centres.","Full truck|Dedicated capacity for larger loads.","#123867","#a3daf3"],
  ["logistics","Parcel Line","From your shop to their door.","Flexible dispatch options for growing online stores, from single parcels to regular collections.","Plan a collection","Express|Ask about same-day local coverage.","Scheduled|Choose a recurring collection window.","Returns|Arrange pickup from a customer address.","#302a42","#cbf090"]
] as const;

export type Design = typeof designs[number];

const themes = [
  ["Neighbourhood practice","Plan a visit","Our services","9:30 am|11:00 am|4:30 pm","Choose a preferred time","Mon – Sat · 9 am to 6 pm","soft"],
  ["Dental studio","Explore treatments","Treatments","First visit|Cleaning|Restoration","Select a treatment","Appointments · Mon – Fri","arch"],
  ["Residential collection","View homes","Available homes","2 bedrooms|3 bedrooms|4 bedrooms","Bedrooms","New Delhi · Private residences","cover"],
  ["Commercial spaces","Find a space","Open spaces","1–4 seats|5–12 seats|13+ seats","Team size","Flexible leases · City centre","grid"],
  ["Creative workshops","Explore workshops","Weekend clubs","Robotics|Story lab|Science club","Choose a club","Ages 8–12 · Weekend sessions","play"],
  ["Evening cohorts","Browse courses","Learning paths","Python|Web apps|Cloud","Choose a track","Live workshops · Project reviews","night"],
  ["Contemporary Indian","See the menu","Dinner menu","Starters|Mains|Dessert","Menu","Tuesday – Sunday · 6–11 pm","dinner"],
  ["Neighbourhood bakery","Build a box","Fresh today","Bread|Pastries|Sweets","Bakery","Pickup · 8 am to 3 pm","pastry"],
  ["The everyday collection","Shop the collection","Studio collection","Ceramics|Textiles|Wood","Material","Small batches · Made in India","studio"],
  ["Outdoor essentials","Explore gear","Field equipment","Packs|Accessories|Hydration","Gear","Collection 01 · Everyday carry","sport"],
  ["Road transport","Estimate freight","Transport services","Local|Regional|Dedicated","Route type","Dispatch desk · Mon – Sat","road"],
  ["Last mile delivery","Estimate delivery","Delivery options","Express|Scheduled|Return","Service","Pickup and returns · City network","parcel"]
];

export function renderSite(design:Design,photo:string){
  const [slug,brand,title,lead,cta,...rest]=design;
  const i=designs.indexOf(design);
  const [eyebrow,button,heading,choices,label,caption,style]=themes[i];
  const [ink,tint]=rest.slice(3);
  const store=i>=6&&i<=9, freight=i>=10, property=slug==="real-estate";
  const esc=(s:string)=>s.replaceAll("&","&amp;").replaceAll("<","&lt;");
  const labels=choices.split("|");
  const items=rest.slice(0,3).map((s,n)=>{
    const [name,copy]=s.split("|");
    const [body,price]=copy.split(" · ₹");
    return `<article data-id="${n}"><small>0${n+1} / ${esc(labels[n])}</small>
      <h3>${esc(name)}</h3><p>${esc(body)}</p>
      ${store?`<button data-price="${price.replaceAll(",","")}" data-product="${esc(name)}">+ Add · ₹${price}</button>`:
       `<a href="#contact" data-pick="${esc(name)}">${property?"Enquire about this space":cta} ↗</a>`}</article>`;
  }).join("");
  const options=labels.map((x,n)=>`<option value="${n}">${x}</option>`).join("");
  const tool=freight?`<label>${label}<select id="kind">${options}</select></label>
    <label>${i===10?"Distance (km)":"Parcel weight (kg)"}<input id="units" type="number" min="1" max="10000" value="${i===10?50:2}"></label><div><small>Sample estimate</small><strong id="rate" aria-live="polite"></strong></div>`:
    `<b>${label}</b><div class="pills">${(i===0?labels:["All",...labels]).map((x,n)=>`<button data-filter="${i===0?n:n-1}" aria-pressed="${n===0&&i!==0}">${x}</button>`).join("")}</div>`;
  const img=`<figure><img src="${photo}" alt="${esc(eyebrow)}"><figcaption>${caption}</figcaption></figure>`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(brand)} | ${esc(title)}</title>
<style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{--ink:${ink};--pop:${tint};--paper:#faf8f2;--solid:var(--ink);--on:white;background:var(--paper);color:var(--ink);margin:0;font:15px/1.6 system-ui,sans-serif}
main,header,footer{max-width:1370px;margin:auto;padding:0 5%}header,footer,nav,.bar,.pills,.basket{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
header{min-height:80px;padding-block:14px}header strong{font-size:21px;letter-spacing:-1px}header strong:before{content:"${["✳","◒","◩","▥","✸","◈","✦","✿","◐","◢","❯","⬡"][i]}";margin-right:9px;font-size:25px}
a{color:inherit;text-underline-offset:5px}nav a{font-weight:600;text-decoration:none;font-size:13px}nav a:last-child{border:1px solid;border-radius:30px;padding:8px 17px}
.hero{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:5%;padding:38px 0;position:relative}
figure{margin:0;position:relative}img{width:100%;height:clamp(330px,40vw,535px);object-fit:cover;display:block}figcaption{position:absolute;bottom:16px;left:16px;right:16px;width:fit-content;background:#fffef1ea;color:#222;border-radius:30px;padding:7px 15px;font-size:12px}
h1,h2,h3{font:normal clamp(44px,6.6vw,94px)/.99 Georgia,serif;letter-spacing:-.048em;margin:18px 0;text-wrap:balance}h2{font-size:clamp(36px,5vw,66px)}h3{font-size:29px}small{font:600 11px/1.5 system-ui;letter-spacing:.15em;text-transform:uppercase}p{max-width:46ch;margin:12px 0 24px;opacity:.86}
button,.cta,input,select{font:600 14px system-ui;padding:13px 18px;border:1px solid;border-radius:30px;color:inherit;background:transparent;cursor:pointer}
.cta,button:hover,button[aria-pressed=true]{background:var(--solid);color:var(--on);border-color:transparent;text-decoration:none;display:inline-block}
.bar{position:relative;padding:22px 24px;border-radius:15px;background:var(--pop);color:${ink};--solid:${ink};--on:white;margin:6px auto 0;box-shadow:0 14px 40px #0001}
.pills{gap:6px;justify-content:start}.pills button{padding:10px 16px;font-size:13px}
label{display:grid;gap:5px;font-weight:600}input,select{width:100%;min-width:155px;border-radius:8px;background:#ffffffc9}#rate{font-size:26px;display:block}
#explore{padding:58px 0 32px}.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}article{padding:23px 0;border-top:1px solid;display:flex;align-items:flex-start;flex-direction:column}article[hidden]{display:none}article a,article button{margin-top:auto;font-weight:600}
.basket{border:1px dashed;padding:18px;border-radius:12px;margin-top:18px}footer{border-top:1px solid;padding-block:36px}footer p{margin:4px 0}footer b{font-size:24px}#selection{white-space:pre-line}
.soft{--paper:#f1f8f3}.soft img{border-radius:50% 50% 20px 20px}.soft article,.play article,.parcel article{padding:22px;background:white;border:0;border-radius:20px}
.arch{--paper:#eef4ff}.arch figure,.night figure,.pastry figure,.parcel figure,.studio figure{order:-1}.arch img{border-radius:200px 200px 0 0}.arch .copy{border-left:4px solid;padding-left:26px}
.cover .hero,.dinner .hero,.road .hero{isolation:isolate;display:flex;min-height:clamp(430px,52vw,650px);padding:6%;color:white;--solid:white;--on:${ink};margin-inline:-5.55%}
:is(.cover,.dinner,.road) figure{position:absolute;inset:0;z-index:-1;background:#111}
:is(.cover,.dinner,.road) img{height:100%;opacity:.92;mask-image:linear-gradient(90deg,#0004,#000)}
:is(.cover,.dinner,.road) figcaption{top:22px;right:4%;left:auto;bottom:auto}
:is(.cover,.dinner,.road) .copy{max-width:62%;text-shadow:0 1px 12px #0008}
.cover .bar,.road .bar{margin-top:-30px;border-radius:0}.cover .bar{background:white}.cover h1{font-style:italic}
.grid h1,.sport h1,.road h1{text-transform:uppercase;font:900 clamp(40px,6vw,82px)/.96 system-ui;letter-spacing:-.06em}
.grid .hero{border-top:2px solid;grid-template-columns:4fr 5fr}.grid .bar,.sport .bar{border-radius:0}.grid button,.grid .cta,.sport button,.sport .cta{border-radius:0}
.play{--paper:#fff6db}.play img{transform:rotate(3deg);border-radius:35px;box-shadow:9px 11px var(--ink)}
:is(.play,.night,.soft,.parcel,.arch) h1{font:800 clamp(40px,5.7vw,80px)/1.04 system-ui;letter-spacing:-.055em}
.night,.dinner,.sport{--paper:${ink};--ink:${tint};--solid:${tint};--on:${ink}}
.night img{border-radius:15px}.night .hero{background:radial-gradient(ellipse,#408bcd33,transparent 72%)}.night small{font-family:monospace}
.dinner .hero{justify-content:center;text-align:center}.dinner img{mask-image:none;opacity:.42}.dinner p{margin-inline:auto}
.dinner .cards,.pastry .cards{display:block}.dinner article,.pastry article{display:grid;grid-template-columns:1fr auto;align-items:center;gap:5px}.dinner article[hidden],.pastry article[hidden]{display:none}.dinner article p,.pastry article p{grid-column:1;margin:0}.dinner article button,.pastry article button{grid-column:2;grid-row:2}
.pastry{--paper:#fff2ed}.pastry img{border-radius:50%}.pastry h1{font-style:italic}.studio .hero{grid-template-columns:1.3fr 1fr}.studio img{height:clamp(340px,48vw,610px)}.studio .bar{background:none;box-shadow:none;border-block:1px solid;border-radius:0}
.sport img{clip-path:polygon(9% 0,100% 0,100% 100%,0 100%)}.road .bar{background:var(--pop)}.parcel{--paper:#eeeaf9}.parcel img{border-radius:12px 100px 12px 100px}
@media(max-width:740px){header{min-height:65px}nav a:first-child{display:none}.hero,.grid .hero,.studio .hero,.cards{grid-template-columns:1fr;gap:24px}.hero{padding:25px 0}figure{order:0!important}img,.studio img{height:260px}
:is(.cover,.dinner,.road) .copy{max-width:100%;padding-block:48px}:is(.cover,.road) img{opacity:.65}.bar{padding:16px}.bar label{width:100%}.pills button{padding:10px}h3{font-size:23px}.cards:has(article[hidden]){grid-template-columns:1fr}#explore{padding-top:36px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style></head>
<body class="${style}">
<!-- Replace example email, illustrative prices and sample copy before publishing. -->
<header><strong>${esc(brand)}</strong><nav><a href="#explore">${heading}</a><a href="#contact">Contact ↗</a></nav></header>
<main><section class="hero"><div class="copy"><small>${eyebrow}</small><h1>${esc(title)}</h1><p>${esc(lead)}</p><a class="cta" href="#tools">${button} ↓</a></div>${img}</section>
<div id="tools" class="bar">${tool}</div>
<section id="explore"><small>${esc(brand)} / 01</small><h2>${heading}</h2>
<div class="cards">${items}</div>
${store?'<div class="basket"><strong id="total" aria-live="polite">Your selection is empty</strong><button id="clear">Clear selection</button></div>':""}
</section></main>
<footer id="contact"><div><b>${cta}</b><p id="selection" aria-live="polite">${caption}</p></div><a class="cta" id="email" href="mailto:hello@example.com">Email us ↗</a></footer>
<script>
const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
const money=n=>'₹'+n.toLocaleString('en-IN');
let time='',choice='';
function update(s){$('#selection').textContent=s;$('#email').href='mailto:hello@example.com?body='+encodeURIComponent(s)}
all('[data-filter]').forEach(b=>b.onclick=()=>{
  all('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  if(${i===0}){time=b.textContent;update(choice+' · Preferred time '+time);return}
  all('article').forEach(a=>a.hidden=b.dataset.filter!=='-1'&&a.dataset.id!==b.dataset.filter);
});
all('[data-pick]').forEach(b=>b.onclick=()=>{choice=b.dataset.pick;update(choice+(time?' · Preferred time '+time:''))});
const cart=new Map();
function tally(){
 let sum=0,rows=[];
 cart.forEach((qty,b)=>{sum+=qty*Number(b.dataset.price);rows.push(qty+' × '+b.dataset.product)});
 $('#total').textContent=sum?rows.join(' / ')+' · '+money(sum):'Your selection is empty';
 update(sum?$('#total').textContent:'Choose an item above');
}
all('[data-price]').forEach(b=>b.onclick=()=>{cart.set(b,(cart.get(b)||0)+1);tally()});
if($('#clear'))$('#clear').onclick=()=>{cart.clear();tally()};
if($('#rate')){
 function calculate(){
 const n=Number($('#units').value),k=Number($('#kind').value);
 const valid=$('#units').checkValidity()&&n>0;
 const price=${i===10?'[450,900,1800][k]+n*[18,24,36][k]':'[55,35,40][k]+n*[28,15,18][k]'};
 $('#rate').textContent=valid?money(price):'Enter 1–10,000';
 update(valid?$('#kind').selectedOptions[0].text+' · '+n+' ${i===10?'km':'kg'} · Sample estimate '+money(price):'Enter valid details above');
 }
 $('#units').oninput=calculate;$('#kind').onchange=calculate;calculate();
}
</script></body></html>`;
}
