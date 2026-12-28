// Draft fixed regional prices, not a live exchange rate.
export const projects = [
  {name:"Website", scope:"Up to five responsive pages and a contact form", price:[5000,300], weeks:3},
  {name:"Mobile app", scope:"One cross-platform app with five core screens", price:[120000,1450], weeks:8},
  {name:"SaaS platform", scope:"A hosted web app with one core workflow and user accounts", price:[180000,2150], weeks:10},
  {name:"AI solution", scope:"A chat interface connected to one AI model", price:[85000,1000], weeks:5},
];

export const extras = [
  {name:"User accounts", price:[15000,180], weeks:1},
  {name:"Admin dashboard", price:[30000,360], weeks:2},
  {name:"Payment gateway", price:[20000,240], weeks:1},
  {name:"External API integration", price:[5000,300], weeks:2},
  {name:"Email notifications", price:[10000,120], weeks:1},
  {name:"AI document search", price:[50000,600], weeks:3},
];

export function estimate(index:number, selected:number[], fast:boolean, usd:boolean) {
  const project = projects[index];
  const items = [project, ...extras.filter((_,i)=>selected.includes(i) && !(index===2 && i===0))];
  const base = items.reduce((sum,item)=>sum+item.price[Number(usd)],0);
  const weeks = items.reduce((sum,item)=>sum+item.weeks,0);
  const low = Math.round(base*(fast?1.25:1));
  const start = Math.ceil(weeks*(fast?0.75:1));
  const money = (n:number)=>new Intl.NumberFormat(usd?"en-US":"en-IN",{style:"currency",currency:usd?"USD":"INR",maximumFractionDigits:0}).format(n);
  const lines = items.map(item=>[item.name,money(item.price[Number(usd)])]);
  if(fast) lines.push(["Priority delivery (+25%)",money(low-base)]);
  const range = money(low)+" – "+money(Math.round(low*1.2));
  const delivery = start+"–"+Math.ceil(start*1.25)+" weeks";
  const summary = [project.scope,...lines.map(row=>row.join(" · ")),(fast?"Priority":"Standard")+" delivery · "+delivery,"Estimated total · "+range+" "+(usd?"USD":"INR")].join("\n");
  return {lines,range,delivery,summary,money};
}
