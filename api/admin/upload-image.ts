import crypto from 'node:crypto';
import path from 'node:path';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

type Req = import('node:http').IncomingMessage;
interface Res { setHeader(name:string,value:string):this; status(code:number):this; json(body:unknown):this; }
const FIREBASE_PROJECT_ID=process.env.FIREBASE_PROJECT_ID||'thermocool-showroom-abuj-6ba1f';
if(!getApps().length) initializeApp({projectId:FIREBASE_PROJECT_ID});
export const config={api:{bodyParser:false}};

const ADMIN_EMAIL='edushineschineduokonkwo@gmail.com';
function required(name:string){const value=String(process.env[name]||'').trim();if(!value)throw new Error(name+' is not configured in Vercel.');return value;}
function client(){
 return new S3Client({region:'auto',endpoint:'https://'+required('R2_ACCOUNT_ID')+'.r2.cloudflarestorage.com',credentials:{accessKeyId:required('R2_ACCESS_KEY_ID'),secretAccessKey:required('R2_SECRET_ACCESS_KEY')}});
}
function publicUrl(key:string){
 const base=String(process.env.R2_PUBLIC_URL||process.env.R2_PUBLIC_BASE_URL||'').trim().replace(/\/+$/,'');
 if(!base)throw new Error('R2_PUBLIC_URL (or R2_PUBLIC_BASE_URL) is not configured.');
 return base+'/'+key.split('/').map(encodeURIComponent).join('/');
}
function cleanName(value:string){return path.basename(value||'product-image').replace(/[^a-zA-Z0-9._-]/g,'_').slice(-100)||'product-image';}
export default async function handler(req:Req,res:Res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='PUT'){res.setHeader('Allow','PUT');return res.status(405).json({error:'Method not allowed.'});}
 try{
  const header=typeof req.headers.authorization==='string'?req.headers.authorization:'';
  const token=header.startsWith('Bearer ')?header.slice(7).trim():'';
  if(!token)return res.status(401).json({error:'Sign in as an administrator before uploading.'});
  const decoded=await getAuth().verifyIdToken(token);
  if((decoded.email||'').toLowerCase()!==ADMIN_EMAIL)return res.status(403).json({error:'Administrator privileges required.'});
  const productId=String(req.headers['x-product-id']||'').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,100);
  if(!productId)return res.status(400).json({error:'A product ID is required for this image.'});
  const contentType=String(req.headers['content-type']||'').split(';')[0].trim().toLowerCase();
  if(!['image/jpeg','image/png','image/webp','image/avif','image/gif'].includes(contentType))return res.status(400).json({error:'Upload a JPG, PNG, WEBP, AVIF or GIF image.'});
  const chunks:Buffer[]=[];let total=0;
  for await(const chunk of req as any){const b=Buffer.from(chunk);total+=b.length;if(total>4*1024*1024)return res.status(413).json({error:'Each product image must be 4 MB or smaller.'});chunks.push(b);}
  if(!total)return res.status(400).json({error:'The selected image is empty.'});
  const bucket=required('R2_BUCKET_NAME');
  const key='product-images/'+productId+'/'+crypto.randomUUID()+'-'+cleanName(String(req.headers['x-file-name']||'product-image'));
  await client().send(new PutObjectCommand({Bucket:bucket,Key:key,Body:Buffer.concat(chunks),ContentType:contentType,CacheControl:'public, max-age=31536000, immutable',Metadata:{productid:productId}}));
  return res.status(200).json({ok:true,url:publicUrl(key),key,storage:'cloudflare-r2'});
 }catch(error:any){
  console.error('Voyage-style R2 upload failed:',{code:error?.Code||error?.code||error?.name,status:error?.$metadata?.httpStatusCode,message:error?.message,requestId:error?.$metadata?.requestId});
  return res.status(Number(error?.status||error?.$metadata?.httpStatusCode)||500).json({error:error instanceof Error?error.message:'Cloudflare R2 upload failed.'});
 }
}
