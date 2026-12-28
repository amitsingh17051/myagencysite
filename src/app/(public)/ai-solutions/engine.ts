export const demos = [
  {
    title:"Ask a document", method:"Passage retrieval", input:"Document",
    sample:"Service agreement\n\nThe initial plan includes five website pages and two design revisions.\n\nThe first design is due within seven working days of kickoff.\n\nHosting and domain fees are billed separately.\n\nSupport is included for 30 days after launch.",
    prompt:"How long is support included?", label:"Your question", action:"Find answer",
    hint:"Find matching passages in a text PDF or pasted document. Answers quote the source."
  },
  {
    title:"Customer support",method:"FAQ matching",input:"Customer message",
    sample:"How much does a website cost? Is hosting included?",
    prompt:"",label:"",action:"Draft reply",hint:"Match a customer question to Metro Tech Seva’s service FAQs."
  },
  {
    title:"Invoice extraction",method:"Field recognition",input:"Invoice text",
    sample:"Invoice # INV-2049\nVendor: Northwind Studio\nInvoice date: 12 June 2026\nDue date: 26 June 2026\nSubtotal: ₹18,000\nTax: ₹3,240\nGrand total: ₹21,240",
    prompt:"",label:"",action:"Extract fields",hint:"Turn labelled invoice text into a structured record for review."
  },
  {
    title:"Résumé match",method:"Keyword comparison",input:"Résumé or skill summary",
    sample:"Software engineer with 6 years of Python, FastAPI and PostgreSQL experience. Built Docker deployments on AWS.",
    prompt:"Python, AWS, FastAPI, Docker, Kubernetes, LangChain",label:"Required skills, separated by commas",action:"Compare skills",hint:"Check which required skills appear explicitly in a résumé. This measures wording only."
  },
  {
    title:"Workflow routing",method:"Naive Bayes classifier",input:"Incoming request",
    sample:"Our production website is down. Customers cannot log in and see a server error.",
    prompt:"",label:"",action:"Simulate routing",hint:"A small classifier trained on example requests suggests a team. No tickets or messages are sent."
  }
];

const words = (s:string) => [...new Set((s.toLowerCase().match(/[\p{L}\p{M}\d]+/gu)||[])
  .filter(w=>w.length>1&&!/^(the|is|are|how|long|does|do|for|can|and|that|what|when|where|my|your|you|in|on|to|of|we|an|it|our|have|with|much|this|please|me|about|from|would|like|need)$/.test(w)))];

const faq = [
  ["price pricing cost charges website budget quote estimate","A five-page website with a contact form starts at ₹5,000. Hosting, domains, third-party services and taxes are billed separately."],
  ["hosting domain fees included extra","Hosting, domains, third-party services and taxes are billed separately."],
  ["timeline delivery weeks duration take time launch","A standard five-page website typically takes 3–4 weeks from kickoff. We confirm dates after reviewing the scope."],
  ["services build develop development mobile app apps ai chatbot automation software","We build web and mobile applications, AI tools and workflow automations. What would you like your users to do?"],
  ["aws cloud deployment deploy docker infrastructure","We can help with AWS deployment, Docker and automated releases. Which stack are you using?"],
  ["contact consultation meeting call discuss","Use our contact page to share your goals and a convenient time to talk."]
];

const teams = [
  ["Engineering","server error down production outage website offline broken login failed crash cannot log bug unavailable urgent fix issue timeout","Check service health and reproduce the issue"],
  ["Sales","new website quote price cost build project proposal estimate design app development budget pricing demo consultation","Prepare a scope call"],
  ["Billing","invoice refund payment charged twice receipt subscription cancel transaction billing money deduction outstanding tax","Review the billing record"]
];
const training=teams.map(t=>words(t[1]));
const vocabulary=new Set(training.flat());

export function analyze(id:number,text:string,query:string):string[][] {
  if(!text.trim())return [["Input required","Enter some text to continue."]];
  if(id===0){
    const keys=words(query);
    const hits=text.split("\f").flatMap((page,p)=>page.split(/\n+|(?<=[.!?])\s+/).map(line=>{
      const tokens=new Set(words(line));
      return {line,p,score:keys.filter(k=>tokens.has(k)).length};
    })).filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,3);
    return hits.length?hits.map(({line,p},i)=>[(i?"Related passage":"Closest passage")+" · Page "+(p+1),line]):[["No matching passage","Try specific words from the document."]];
  }
  if(id===1){
    const tokens=words(text);
    const matches=faq.map(([tags,answer])=>({answer,score:words(tags).filter(t=>tokens.includes(t)).length})).sort((a,b)=>b.score-a.score);
    return matches[0].score?[["Suggested reply",matches[0].answer],["Source","Agency service FAQs"]]:[["Human review","No FAQ matched. Ask a team member to follow up."]];
  }
  if(id===2){
    const fields=[
      ["Invoice number","invoice[ \\t]*(?:no\\.?|number|#|id)|inv[ \\t]*#"],
      ["Vendor","vendor|supplier|seller|from"],["Invoice date","(?:invoice )?date"],
      ["Due date","due date|due"],["Tax","gst|tax|vat"],["Total","grand total|amount due|total amount|total"]
    ];
    return fields.map(([key,pattern])=>[key,text.match(new RegExp("^[ \\t]*(?:"+pattern+")[ \\t]*[:#-]?[ \\t]*(\\S.*)$","im"))?.[1]?.trim()||"Not found"]);
  }
  if(id===3){
    const skills=[...new Set(query.toLowerCase().split(/[,\n]/).map(s=>s.trim()).filter(Boolean))];
    if(!skills.length)return [["Skills required","Add a list of skills to compare."]];
    const source=text.toLowerCase().replace(/[^\p{L}\d+#.]+/gu," ").replace(/\.(?= |$)/g,"");
    const found=skills.filter(s=>(" "+source+" ").includes(" "+s+" "));
    return [["Skills mentioned",found.length+" of "+skills.length],["Found",found.join(", ")||"None"],["Not mentioned",skills.filter(s=>!found.includes(s)).join(", ")||"None"]];
  }
  const tokens=words(text).filter(t=>vocabulary.has(t));
  const ranked=training.map((bag,i)=>({i,score:tokens.reduce((v,t)=>v+Math.log((bag.includes(t)?2:1)/(bag.length+vocabulary.size)),0)})).sort((a,b)=>b.score-a.score);
  if(!tokens.length||ranked[0].score-ranked[1].score<0.2)return [["Manual review","No clear match for Engineering, Sales or Billing."]];
  const i=ranked[0].i;
  return [["Suggested team",teams[i][0]],["Matching terms",tokens.filter(t=>training[i].includes(t)).join(", ")],["Next step",teams[i][2]]];
}
