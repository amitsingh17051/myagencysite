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

const drawings:Record<string,string>={
  healthcare:"M115 42H165V95H218V145H165V198H115V145H62V95H115Z M30 120H84L100 96L126 157L150 77L168 120H250",
  "real-estate":"M38 193V91L127 39L218 91V193Z M127 39V193 M38 91L127 139L218 91 M218 193L249 165V65L162 18L127 39 M69 193V139L98 155V193",
  education:"M140 88Q87 43 28 62V171Q85 152 140 195Q195 152 252 171V62Q193 43 140 88V195 M52 91L110 109 M52 114L110 132 M170 109L228 91 M170 132L228 114 M140 46V20 M108 53L92 30 M172 53L188 30",
  restaurants:"M140 55A72 72 0 1 0 141 55Z M140 76A51 51 0 1 0 141 76Z M32 52V94Q46 116 60 94V52 M46 52V202 M241 202V50Q213 71 225 134H241 M111 132Q132 86 171 105Q161 153 111 132L159 111",
  "e-commerce":"M54 83H226L242 201H38Z M101 109V67A39 39 0 0 1 179 67V109 M115 150L133 168L169 128",
  logistics:"M27 158V67H158V158H94 M158 96H209L244 133V158H226 M158 158H187 M74 139A20 20 0 1 0 75 139Z M206 139A20 20 0 1 0 207 139Z M17 93H80 M10 116H59 M183 98V133H244"
};

export function renderSite(design:Design){
  const [slug,brand,title,lead,cta,...rest]=design;
  const [ink,tint]=rest.slice(3);
  const bold=designs.indexOf(design)%2===1;
  const escape=(v:string)=>v.replaceAll("&","&amp;").replaceAll("<","&lt;");
  const cards=rest.slice(0,3).map((row,i)=>{
    const [label,body]=row.split("|");
    return `<article><small>0${i+1}</small><h2>${escape(label)}</h2><p>${escape(body)}</p></article>`;
  }).join("");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(brand)} | ${escape(title)}</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#fcfaf5;color:${ink};font:16px/1.55 system-ui,sans-serif}
main,header,footer{width:min(90%,1100px);margin:auto}header,footer{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:24px 0}
a{color:inherit;text-underline-offset:5px}header b{font-size:21px;letter-spacing:-.7px}
section{display:grid;grid-template-columns:1.25fr 1fr;gap:6%;align-items:center;padding:6% 0}
svg{display:block;width:100%;background:${tint};border-radius:50% 50% 8px 8px;color:${ink}}
h1,h2{font:normal clamp(38px,6vw,78px)/1.02 Georgia,serif;letter-spacing:-.04em;margin:16px 0}
h2{font-size:30px}p{max-width:46ch;margin:10px 0 22px}small{font-weight:bold;letter-spacing:2px;text-transform:uppercase}
.cta{display:inline-block;text-decoration:none;padding:12px 22px;border-radius:30px;background:${ink};color:white}
aside{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin:32px 0}
article{border-top:1px solid;padding:20px 0}footer{border-top:1px solid;font-size:14px}
${bold?`body{background:${ink};color:${tint}}section{grid-template-columns:1fr 1.4fr}svg{order:-1;border-radius:8px;transform:rotate(-3deg)}h1,h2{font-family:system-ui;font-weight:800;letter-spacing:-.055em}p{color:white}.cta{border-radius:5px;color:${ink};background:${tint}}article{padding:22px;border:1px solid;border-radius:8px}`:""}
@media(max-width:680px){section,aside{grid-template-columns:1fr;gap:18px}svg{max-width:300px;margin:auto}article{padding:15px}header b{font-size:18px}}
</style></head><body>
<!-- Starter template. Replace sample text and hello@example.com before publishing. -->
<header><b>✳ ${escape(brand)}</b><a href="#explore">Explore ↓</a></header>
<main><section><div><small>${slug.replace("-"," ")}</small><h1>${escape(title)}</h1><p>${escape(lead)}</p><a class="cta" href="#contact">${escape(cta)} ↗</a></div>
<svg viewBox="0 0 280 240" aria-hidden="true"><circle cx="140" cy="120" r="95" fill="white" opacity=".35"/><path d="${drawings[slug]}" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>
</section><aside id="explore">${cards}</aside></main>
<footer id="contact"><b>${escape(cta)}</b><a href="mailto:hello@example.com">hello@example.com ↗</a></footer>
</body></html>`;
}
