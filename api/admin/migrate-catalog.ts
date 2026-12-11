import crypto from 'node:crypto';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { MIGRATED_CATEGORIES, MIGRATED_PRODUCTS } from '../../src/data/migratedCatalog';

type Req = import('node:http').IncomingMessage & { body?: any };
interface Res { setHeader(name:string,value:string):this; status(code:number):this; json(body:unknown):this; }
const ADMIN_EMAIL='edushineschineduokonkwo@gmail.com';
if(!getApps().length) initializeApp({projectId:process.env.FIREBASE_PROJECT_ID||'thermocool-showroom-abuj-6ba1f'});
const db=getFirestore();
const hmac=(key:Buffer|string,value:string)=>crypto.createHmac('sha256',key).update(value,'utf8').digest();
const hash=(value:Buffer|string)=>crypto.createHash('sha256').update(value).digest('hex');
const enc=(value:string)=>value.split('/').map(p=>encodeURIComponent(p).replace(/[!'()*]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase())).join('/');
async function putR2(key:string,body:Buffer,contentType:string){
 const account=process.env.R2_ACCOUNT_ID!, access=process.env.R2_ACCESS_KEY_ID!, secret=process.env.R2_SECRET_ACCESS_KEY!;
 const bucket=process.env.R2_BUCKET_NAME||'thermocool-showroom-products';
 const endpoint=new URL(process.env.R2_ENDPOINT||'https://'+account+'.r2.cloudflarestorage.com');
 const date=new Date().toISOString().replace(/[:-]|\.\d{3}/g,''); const day=date.slice(0,8), payload=hash(body);
 const uri='/'+enc(bucket)+'/'+enc(key), signed='content-type;host;x-amz-content-sha256;x-amz-date';
 const headers='content-type:'+contentType+'\n'+'host:'+endpoint.host+'\n'+'x-amz-content-sha256:'+payload+'\n'+'x-amz-date:'+date+'\n';
 const canonical=['PUT',uri,'',headers,signed,payload].join('\n'), scope=day+'/auto/s3/aws4_request';
 const sign=['AWS4-HMAC-SHA256',date,scope,hash(canonical)].join('\n');
 const dk=hmac('AWS4'+secret,day), rk=hmac(dk,'auto'), sk=hmac(rk,'s3'), signing=hmac(sk,'aws4_request');
 const signature=crypto.createHmac('sha256',signing).update(sign).digest('hex');
 const authorization='AWS4-HMAC-SHA256 Credential='+access+'/'+scope+', SignedHeaders='+signed+', Signature='+signature;
 const response=await fetch(endpoint.origin+uri,{method:'PUT',headers:{Authorization:authorization,'Content-Type':contentType,'x-amz-content-sha256':payload,'x-amz-date':date},body});
 if(!response.ok)throw new Error('R2 upload failed ('+response.status+'): '+(await response.text()).slice(0,250));
 const publicBase=(process.env.R2_PUBLIC_URL||process.env.R2_PUBLIC_BASE_URL||'').replace(/\/$/,'');
 if(!publicBase)throw new Error('R2 public URL is missing. Set R2_PUBLIC_URL or R2_PUBLIC_BASE_URL in Vercel Production.');
 return publicBase+'/'+key.split('/').map(encodeURIComponent).join('/');
}
export default async function handler(req:Req,res:Res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'});}
 try{
  const header=typeof req.headers.authorization==='string'?req.headers.authorization:'';
  if(!header.startsWith('Bearer '))return res.status(401).json({error:'Admin sign-in required.'});
  const user=await getAuth().verifyIdToken(header.slice(7).trim());
  if((user.email||'').toLowerCase()!==ADMIN_EMAIL)return res.status(403).json({error:'Administrator privileges required.'});
  const {phase,cursor=0,imageMap={}}=req.body||{};
  if(phase==='images'){
   const account=process.env.R2_ACCOUNT_ID,access=process.env.R2_ACCESS_KEY_ID,secret=process.env.R2_SECRET_ACCESS_KEY,pub=process.env.R2_PUBLIC_URL||process.env.R2_PUBLIC_BASE_URL;
   if(!account||!access||!secret||!pub)return res.status(503).json({error:'R2 configuration is incomplete. Required: R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY and either R2_PUBLIC_URL or R2_PUBLIC_BASE_URL. R2_BUCKET_NAME and R2_ENDPOINT are optional.'});
   const images=Array.from(new Set(MIGRATED_PRODUCTS.flatMap(p=>p.images||[]).filter(p=>p.startsWith('/migrated/products/'))));
   const start=Math.max(0,Number(cursor)||0), chunk=images.slice(start,start+4);
   const forwarded=(req.headers['x-forwarded-host']||req.headers.host) as string;
   const sourceBase=(process.env.APP_URL|| (process.env.VERCEL_URL?'https://'+process.env.VERCEL_URL:(forwarded?'https://'+forwarded:''))).replace(/\/$/,'');
   if(!sourceBase)return res.status(400).json({error:'Cannot determine the deployed source image URL. Set APP_URL in Vercel Production.'});
   const mapping:Record<string,string>={};
   for(const path of chunk){
    const source=await fetch(sourceBase+path);
    if(!source.ok)throw new Error('Source product image unavailable (HTTP '+source.status+') at '+sourceBase+path+'.');
    const type=source.headers.get('content-type')||'image/jpeg';
    if(!type.startsWith('image/'))throw new Error('Source did not return an image: '+path);
    const body=Buffer.from(await source.arrayBuffer());
    if(!body.length||body.length>8*1024*1024)throw new Error('Source image is empty or larger than 8 MB: '+path);
    const name=path.split('/').pop()||'product.jpg', key='products/migrated/'+name;
    mapping[path]=await putR2(key,body,type);
   }
   return res.status(200).json({mapping,nextCursor:start+chunk.length,done:start+chunk.length>=images.length,total:images.length,uploaded:chunk.length});
  }
  if(phase==='finalize'){
   if(!imageMap||typeof imageMap!=='object'||Array.isArray(imageMap))return res.status(400).json({error:'Image URL mapping is required.'});
   let productCount=0,categoryCount=0;
   for(let i=0;i<MIGRATED_PRODUCTS.length;i+=400){
    const batch=db.batch();
    for(const product of MIGRATED_PRODUCTS.slice(i,i+400)){
     const images=(product.images||[]).map((src:string)=>imageMap[src]||src);
     batch.set(db.collection('products').doc(product.id),{...product,images,migrationSource:'woocommerce',migratedAt:new Date().toISOString()},{merge:true});
     productCount++;
    }
    await batch.commit();
   }
   for(let i=0;i<MIGRATED_CATEGORIES.length;i+=400){
    const batch=db.batch();
    for(const category of MIGRATED_CATEGORIES.slice(i,i+400)){
     batch.set(db.collection('categories').doc(String(category.id)),{...category,migrationSource:'woocommerce',migratedAt:new Date().toISOString()},{merge:true});
     categoryCount++;
    }
    await batch.commit();
   }
   return res.status(200).json({success:true,products:productCount,categories:categoryCount,images:Object.keys(imageMap).length});
  }
  return res.status(400).json({error:'Unknown migration phase.'});
 }catch(error){
  console.error('WooCommerce catalog migration failed:',error);
  return res.status(500).json({error:error instanceof Error?error.message:'Catalog migration failed.'});
 }
}