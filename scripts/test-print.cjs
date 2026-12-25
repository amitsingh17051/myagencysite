// Exercise the route in memory, without network, database, payment or printer access.
const ts=require("typescript"),fs=require("fs"),assert=require("node:assert/strict");
const sharp=require("sharp");
function load(file,mocks={}){
  const js=ts.transpileModule(fs.readFileSync(file,"utf8"),{compilerOptions:{
    module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true
  }}).outputText;
  const out={};
  new Function("exports","require","process","fetch",js)(out,k=>mocks[k]||require(k),{env},gateway);
  return out;
}
const env={SITE_URL:"https://example.org",CASHFREE_MODE:"production",PRINT_AGENT_TOKEN:"A".repeat(40),CASHFREE_APP_ID:"test",CASHFREE_SECRET_KEY:"test"};
let row,payment;
async function gateway(url,options){
  if(options.body){
    const data=JSON.parse(options.body);
    assert.equal(data.order_amount,60);
    return Response.json({order_id:data.order_id,payment_session_id:"fake"});
  }
  return Response.json(payment);
}
const shared=load("src/lib/print.ts");
const db={
  printStation:{findUnique:()=>({seen:new Date()}),upsert:()=>{}},
  printJob:{
    count:()=>0,create:({data})=>row={...data,status:"waiting"},
    updateMany:({where,data})=>{
      if(where.id===row.id && where.status===row.status){Object.assign(row,data);return {count:1}}
      return {count:0};
    },
    deleteMany:()=>{},findFirst:({where})=>where.status===row.status?row:null,findUniqueOrThrow:()=>row
  }
};
const mocks={"@/lib/db":{prisma:db},"@/lib/print":shared,"@/lib/rate-limit":load("src/lib/rate-limit.ts")};
const api=load("src/app/api/print/route.ts",mocks);
const endpoint="https://example.org/api/print";
function agent(action="poll",key=env.PRINT_AGENT_TOKEN,route=api){
  return route.POST(new Request(endpoint+"?agent=1",{method:"POST",headers:{authorization:"Bearer "+key},body:JSON.stringify({action,id:row.id})}));
}
(async()=>{
  assert.deepEqual(shared.selection("1-3,2,5",5),[1,2,3,5]);
  for(const v of ["-1","4-2","1-30","0","8"]) assert.deepEqual(shared.selection(v,6),[]);
  assert.equal(shared.price(false,3,2),60);
  const form=new FormData();
  const jpg=await sharp({create:{width:100,height:150,channels:3,background:"red"}}).jpeg().toBuffer();
  for(let i=0;i<2;i++)form.append("page",new Blob([jpg],{type:"image/jpeg"}),"test.jpg");
  form.set("phone","9000000000");form.set("mode","colour");form.set("copies","2");form.set("amount","1");
  const res=await api.POST(new Request(endpoint,{method:"POST",headers:{"content-length":"4000"},body:form}));
  assert.equal((await res.json()).amount,60);
  assert.equal((await agent("poll","bad")).status,401);
  const good={order_id:row.id,order_currency:"INR",order_status:"PAID",order_amount:60};
  for(const change of [{order_id:"wrong"},{order_status:"ACTIVE"},{order_amount:1},{order_currency:"USD"}]){
    payment={...good,...change};await agent();assert.equal(row.status,"waiting");
  }
  payment=good;
  const claim=await (await agent()).json();
  assert.equal(claim.images.length,2);assert.equal(row.status,"sending");
  assert.deepEqual(await (await agent()).json(),{});
  await agent("review");assert.equal(row.status,"review");
  row.status="sending";await agent("sent");assert.equal(row.document,null);
  row.status="waiting";env.CASHFREE_MODE="sandbox";
  await agent("poll",env.PRINT_AGENT_TOKEN,load("src/app/api/print/route.ts",mocks));
  assert.equal(row.status,"tested");
  console.log("Print integration tests passed");
})().catch(e=>{console.error(e);process.exitCode=1});
