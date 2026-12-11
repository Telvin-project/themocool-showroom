import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
type Req = import('node:http').IncomingMessage & { query?: Record<string,string|string[]|undefined> };
interface Res { setHeader(name:string,value:string):this; status(code:number):this; json(body:unknown):this; }
if(!getApps().length) initializeApp({projectId:process.env.FIREBASE_PROJECT_ID||'thermocool-showroom-abuj-6ba1f'});
function findString(v:any,keys:string[]):string|undefined {
 if(!v||typeof v!=='object')return;
 for(const k of keys)if(typeof v[k]==='string'&&v[k].trim())return v[k].trim();
 for(const x of Object.values(v)){const r=findString(x,keys);if(r)return r;}
}
export default async function handler(req:Req,res:Res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'Method not allowed.'});}
 try{
  const auth=typeof req.headers.authorization==='string'?req.headers.authorization:'';
  if(!auth.startsWith('Bearer '))return res.status(401).json({error:'Authentication required.'});
  await getAuth().verifyIdToken(auth.slice(7).trim());
  const key=process.env.CREDIBLY_API_KEY;
  if(!key)return res.status(503).json({error:'CREDIBLY_API_KEY is not configured.'});
  const raw=req.query?.reference;
  const reference=Array.isArray(raw)?raw[0]:raw;
  if(!reference||!/^[a-zA-Z0-9_-]{4,128}$/.test(reference))return res.status(400).json({error:'A valid Credably installment reference is required.'});
  const base=new URL(process.env.CREDIBLY_BASE_URL||'https://api.credably.ng');
  if(base.protocol!=='https:'||base.hostname!=='api.credably.ng')return res.status(503).json({error:'Invalid CREDIBLY_BASE_URL.'});
  const response=await fetch(new URL('/v1/installments/'+encodeURIComponent(reference),base.origin),{headers:{Authorization:'Bearer '+key,Accept:'application/json'}});
  const rawBody=await response.text();let data:any={};try{data=rawBody?JSON.parse(rawBody):{};}catch{data={message:rawBody.slice(0,250)};}
  if(!response.ok)return res.status(response.status).json({error:data.message||data.error||'Credably status lookup failed.'});
  return res.status(200).json({reference,status:findString(data,['state','status'])||'pending',providerMessage:findString(data,['message'])||'Credably status retrieved.',installment:data});
 }catch(e:any){return res.status(Number(e?.status)||502).json({error:e instanceof Error?e.message:'Unable to retrieve Credably status.'});}
}