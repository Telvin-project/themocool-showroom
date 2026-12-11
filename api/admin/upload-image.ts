type VercelRequest = import('node:http').IncomingMessage & { body?: any };
interface VercelResponse {
  setHeader(name: string, value: string): this;
  status(code: number): this;
  json(body: unknown): this;
}
import crypto from 'node:crypto';
import path from 'node:path';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// The Firebase project ID is public configuration, not a credential.
const FIREBASE_PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'thermocool-showroom-abuj-6ba1f';
if (!getApps().length) initializeApp({ projectId: FIREBASE_PROJECT_ID });

export const config = { api: { bodyParser: { sizeLimit: '4mb' } } };

const ADMIN_EMAIL = 'edushineschineduokonkwo@gmail.com';

function hmac(key: Buffer | string, value: string): Buffer {
  return crypto.createHmac('sha256', key).update(value, 'utf8').digest();
}
function sha256(value: Buffer | string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}
function encodePath(value: string): string {
  return value.split('/').map((part) =>
    encodeURIComponent(part).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)
  ).join('/');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  try {
    const authHeader = typeof req.headers.authorization === 'string' ? req.headers.authorization : '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) return res.status(401).json({ error: 'Sign in as an administrator before uploading.' });

    const decoded = await getAuth().verifyIdToken(token);
    if ((decoded.email || '').toLowerCase() !== ADMIN_EMAIL) {
      return res.status(403).json({ error: 'Administrator privileges required.' });
    }

    const { filename, dataUrl } = req.body || {};
    if (typeof filename !== 'string' || typeof dataUrl !== 'string') {
      return res.status(400).json({ error: 'filename and image data are required.' });
    }
    const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/);
    if (!match) return res.status(400).json({ error: 'Only PNG, JPEG, or WebP images are permitted.' });

    const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
    const contentType = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
    const body = Buffer.from(match[2], 'base64');
    if (!body.length || body.length > 2.5 * 1024 * 1024) {
      return res.status(400).json({ error: 'Each optimized image must be no more than 2.5 MB to fit Vercel's serverless request limit.' });
    }

    const accountId = process.env.R2_ACCOUNT_ID;
    const accessKeyId = process.env.R2_ACCESS_KEY_ID;
    const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
    const bucket = process.env.R2_BUCKET_NAME || 'thermocool-showroom-products';
    const endpoint = (process.env.R2_ENDPOINT || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '')).replace(/\/$/, '');
    const publicBase = (process.env.R2_PUBLIC_URL || process.env.R2_PUBLIC_BASE_URL || '').replace(/\/$/, '');

    if (!accountId || !accessKeyId || !secretAccessKey || !endpoint || !publicBase) {
      return res.status(503).json({ error: 'Cloudflare R2 is not fully configured. Check R2_ACCOUNT_ID, R2_BUCKET_NAME, R2_ENDPOINT, R2_PUBLIC_URL, R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY in Vercel Production.' });
    }

    let endpointUrl: URL;
    try {
      endpointUrl = new URL(endpoint);
      if (endpointUrl.protocol !== 'https:') throw new Error('HTTPS required');
    } catch {
      return res.status(503).json({ error: 'R2_ENDPOINT must be the HTTPS S3 API endpoint for your Cloudflare account.' });
    }

    const baseName = path.basename(filename, path.extname(filename)).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 60) || 'product';
    const key = `products/${Date.now()}_${crypto.randomBytes(5).toString('hex')}_${baseName}.${ext}`;
    const canonicalUri = `/${encodePath(bucket)}/${encodePath(key)}`;
    const amzDate = new Date().toISOString().replace(/[:-]|\.\d{3}/g, '');
    const dateStamp = amzDate.slice(0, 8);
    const payloadHash = sha256(body);
    const signedHeaders = 'content-type;host;x-amz-content-sha256;x-amz-date';
    const canonicalHeaders =
      `content-type:${contentType}\n` +
      `host:${endpointUrl.host}\n` +
      `x-amz-content-sha256:${payloadHash}\n` +
      `x-amz-date:${amzDate}\n`;
    const canonicalRequest = ['PUT', canonicalUri, '', canonicalHeaders, signedHeaders, payloadHash].join('\n');
    const scope = `${dateStamp}/auto/s3/aws4_request`;
    const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256(canonicalRequest)].join('\n');
    const dateKey = hmac(`AWS4${secretAccessKey}`, dateStamp);
    const regionKey = hmac(dateKey, 'auto');
    const serviceKey = hmac(regionKey, 's3');
    const signingKey = hmac(serviceKey, 'aws4_request');
    const signature = crypto.createHmac('sha256', signingKey).update(stringToSign).digest('hex');
    const authorization = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

    const upload = await fetch(`${endpoint}${canonicalUri}`, {
      method: 'PUT',
      headers: {
        Authorization: authorization,
        'Content-Type': contentType,
        'x-amz-content-sha256': payloadHash,
        'x-amz-date': amzDate,
      },
      body,
    });

    if (!upload.ok) {
      const detail = await upload.text().catch(() => '');
      console.error('R2 upload failed:', upload.status, detail.slice(0, 500));
      return res.status(502).json({ error: `Cloudflare R2 rejected the upload (HTTP ${upload.status}). Check that the R2 token has Object Read & Write permission for the selected bucket.` });
    }

    return res.status(200).json({
      url: `${publicBase}/${key.split('/').map(encodeURIComponent).join('/')}`,
      key,
      storage: 'cloudflare-r2',
    });
  } catch (error) {
    console.error('Admin image upload API error:', error);
    const message = error instanceof Error ? error.message : 'Unknown upload error';
    return res.status(500).json({ error: `Image upload service failed: ${message.slice(0, 180)}` });
  }
}
