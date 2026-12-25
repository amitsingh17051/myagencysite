import {randomBytes, timingSafeEqual} from "node:crypto";

import sharp from "sharp";
import {prisma} from "@/lib/db";
import {price, verified} from "@/lib/print";
import {checkRateLimit,getClientIp} from "@/lib/rate-limit";

export const dynamic = "force-dynamic";
const jobs = prisma.printJob;
const env = process.env;
const live = env.CASHFREE_MODE === "production";
const token = env.PRINT_AGENT_TOKEN || "";
const site = (env.SITE_URL || "").replace(/\/$/,"");
const configured = !!(env.CASHFREE_APP_ID && env.CASHFREE_SECRET_KEY && token.length>=32 && /^https:\/\//.test(site));
const ago = (seconds:number)=>new Date(Date.now()-seconds*1000);
const json = (data:unknown,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
const fail = (error:string,status=400)=>json({error},status);
async function online(){
  if (!configured) return false;
  const station=await prisma.printStation.findUnique({where:{id:"canon"}});
  return !!station && station.seen>ago(30);
}
async function cashfree(path:string,body?:object){
  const response=await fetch((live?"https://api.cashfree.com":"https://sandbox.cashfree.com")+"/pg/orders"+path,{
    method:body?"POST":"GET",cache:"no-store",signal:AbortSignal.timeout(9000),
    headers:{"x-client-id":env.CASHFREE_APP_ID!,"x-client-secret":env.CASHFREE_SECRET_KEY!,
      "x-api-version":"2025-01-01","Content-Type":"application/json"},
    body:body?JSON.stringify(body):undefined
  });
  if(!response.ok) throw Error("Cashfree "+response.status);
  return response.json();
}
export async function GET(req:Request){
  const id=new URL(req.url).searchParams.get("id");
  if(!id) return json({online:await online(),sandbox:!live});
  if(!/^[a-f0-9]{32}$/.test(id)) return fail("Invalid order");
  const job=await jobs.findUnique({where:{id},select:{status:true,amount:true,copies:true,pages:true,colour:true}});
  return job?json(job):fail("Order not found",404);
}

async function create(req:Request){
  if(!await online()) return fail("The print station is offline. Please ask at the counter.",503);
  if(!checkRateLimit("print:"+getClientIp(req),8,60000).allowed ||
     !checkRateLimit("print:all",30,60000).allowed) return fail("Please try again in a minute.",429);
  const length=Number(req.headers.get("content-length"));
  if(!length || length>16*1024*1024) return fail("Select fewer pages. Maximum upload is 16 MB.",413);
  const form=await req.formData();
  const pages=form.getAll("page"), copies=Number(form.get("copies")), mode=form.get("mode");
  const phone=String(form.get("phone"));
  if(!/^[6-9]\d{9}$/.test(phone) || !Number.isInteger(copies) || copies<1 || copies>10 ||
     !pages.length || pages.length>20 || !["mono","colour"].includes(String(mode))) return fail("Check phone, copies and pages.");
  if(await jobs.count({where:{status:"waiting"}})>=40) return fail("Print queue busy. Please ask at the counter.",503);
  const colour=mode==="colour";
  const images:string[]=[];
  // Re-encode every selected page. Never forward uploaded PDF commands to the agent.
  for(const file of pages){
    if(typeof file==="string" || file.type!=="image/jpeg") return fail("Invalid page");
    const image=sharp(Buffer.from(await file.arrayBuffer()),{limitInputPixels:6000000,failOn:"error"});
    if((await image.metadata()).format!=="jpeg") return fail("Invalid page");
    if(!colour) image.greyscale();
    images.push((await image.jpeg({quality:94}).toBuffer()).toString("base64"));
  }
  const id=randomBytes(16).toString("hex"), amount=price(colour,pages.length,copies);
  const document=Buffer.from(JSON.stringify(images));
  await jobs.create({data:{id,amount,colour,copies,pages:pages.length,document},select:{id:true}});
  try{
    const order=await cashfree("",{order_id:id,order_amount:amount,order_currency:"INR",
      customer_details:{customer_id:id,customer_phone:phone},
      order_meta:{return_url:site+"/print?order="+id,payment_methods:"upi"},
      order_expiry_time:new Date(Date.now()+30*60000).toISOString()});
    if(order.order_id!==id || !order.payment_session_id) throw Error("Order unavailable");
    return json({id,session:order.payment_session_id,mode:live?"production":"sandbox",amount});
  }catch{
    await jobs.deleteMany({where:{id,status:"waiting"}});
    return fail("Cashfree checkout unavailable. Please ask at the counter.",502);
  }
}

// The agent continues reconciliation even if the customer closes their browser.
async function poll(){
  const seen=new Date();
  await prisma.printStation.upsert({where:{id:"canon"},update:{seen},create:{id:"canon",seen}});
  await jobs.updateMany({where:{status:"sending",updated:{lt:ago(600)}},data:{status:"review"}});
  await jobs.updateMany({where:{status:{in:["waiting","paid","review"]},created:{lt:ago(86400)}},
    data:{status:"expired",document:null}});
  await jobs.deleteMany({where:{created:{lt:ago(604800)}}});
  const pending=await jobs.findFirst({where:{status:"waiting",checked:{lt:ago(5)}},orderBy:{checked:"asc"},select:{id:true,amount:true}});
  if(pending){
    const {id,amount}=pending;
    await jobs.updateMany({where:{id,status:"waiting"},data:{checked:seen}});
    try{
      const order=await cashfree("/"+id);
      if(verified(order,id,amount))
        await jobs.updateMany({where:{id,status:"waiting"},data:live?{status:"paid"}:{status:"tested",document:null}});
      else if(["EXPIRED","TERMINATED"].includes(order.order_status))
        await jobs.updateMany({where:{id,status:"waiting"},data:{status:"expired",document:null}});
    }catch{console.warn("Print payment verification deferred",id.slice(-8));}
  }
  if(!live) return json({});
  const next=await jobs.findFirst({where:{status:"paid"},orderBy:{created:"asc"},select:{id:true}});
  if(!next) return json({});
  const {id}=next;
  const claimed=await jobs.updateMany({where:{id,status:"paid"},data:{status:"sending"}});
  if(!claimed.count) return json({});
  const job=await jobs.findUniqueOrThrow({where:{id}});
  return json({id,colour:job.colour,copies:job.copies,images:JSON.parse(Buffer.from(job.document!).toString("utf8"))});
}

export async function POST(req:Request){
  try{
    if(!new URL(req.url).searchParams.has("agent")) return await create(req);
    const actual=Buffer.from(req.headers.get("authorization")||""), expected=Buffer.from("Bearer "+token);
    if(!configured || actual.length!==expected.length || !timingSafeEqual(actual,expected)) return fail("Unauthorized",401);
    const {action,id}=await req.json();
    if(action==="poll") return await poll();
    if(!["sent","review"].includes(action)||typeof id!=="string") return fail("Invalid acknowledgement");
    await jobs.updateMany({where:{id,status:"sending"},data:action==="sent"?{status:"sent",document:null}:{status:"review"}});
    return json({ok:true});
  }catch{return fail("Could not process the print request. Please ask at the counter.",503);}
}
