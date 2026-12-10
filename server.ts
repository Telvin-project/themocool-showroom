import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth, DecodedIdToken } from 'firebase-admin/auth';
import firebaseConfig from './firebase-applet-config.json' with { type: 'json' };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (!getApps().length) {
  initializeApp({
    projectId: firebaseConfig.projectId,
  });
}
const adminAuth = getAuth();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const RECEIPT_SIGNING_SECRET =
  process.env.RECEIPT_SIGNING_SECRET || crypto.randomBytes(32).toString('hex');

const LEDGER_DIR = path.resolve(__dirname, 'backups');
const LEDGER_FILE = path.join(LEDGER_DIR, 'payment_ledger.json');
const UPLOADS_DIR = path.resolve(__dirname, 'public', 'uploads');

fs.mkdirSync(LEDGER_DIR, { recursive: true });
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

interface LedgerEntry {
  reference: string;
  gateway: 'paystack' | 'credably' | 'bank_transfer' | 'paysmallsmall';
  orderId: string;
  planId?: string;
  amount: number;
  status: 'verified' | 'failed';
  verifiedAt: string;
  receipt: string;
  rawSummary?: string;
}

function readLedger(): Record<string, LedgerEntry> {
  try {
    if (!fs.existsSync(LEDGER_FILE)) return {};
    return JSON.parse(fs.readFileSync(LEDGER_FILE, 'utf8'));
  } catch {
    return {};
  }
}

function writeLedgerEntry(entry: LedgerEntry): boolean {
  const ledger = readLedger();
  if (ledger[entry.reference]) {
    return false; // Duplicate protection
  }
  ledger[entry.reference] = entry;
  fs.writeFileSync(LEDGER_FILE, JSON.stringify(ledger, null, 2));
  return true;
}

function signReceipt(reference: string, orderId: string, amount: number, gateway: string): string {
  const payload = `${reference}:${orderId}:${amount}:${gateway}`;
  const sig = crypto
    .createHmac('sha256', RECEIPT_SIGNING_SECRET)
    .update(payload)
    .digest('hex')
    .slice(0, 24);
  return `VER-${gateway.toUpperCase()}-${sig}`;
}

interface AuthRequest extends Request {
  user?: DecodedIdToken;
}

async function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Please sign in.' });
  }
  const token = authHeader.slice(7).trim();
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired authentication session.' });
  }
}

function requireAdmin(req: AuthRequest, res: Response, next: NextFunction) {
  const email = req.user?.email?.toLowerCase();
  if (email !== 'edushineschineduokonkwo@gmail.com') {
    return res.status(403).json({ error: 'Administrator privileges required.' });
  }
  next();
}

// Webhooks MUST receive raw body for HMAC signature verification
app.post(
  '/api/webhooks/paystack',
  express.raw({ type: 'application/json' }),
  (req: Request, res: Response) => {
    const secret = process.env.PAYSTACK_WEBHOOK_SECRET || process.env.PAYSTACK_SECRET_KEY;
    if (!secret) {
      return res.status(503).json({ error: 'Paystack webhook secret not configured.' });
    }
    const sig = req.headers['x-paystack-signature'];
    if (typeof sig !== 'string') {
      return res.status(400).json({ error: 'Missing Paystack signature header.' });
    }
    const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from(JSON.stringify(req.body || {}));
    const expected = crypto.createHmac('sha512', secret).update(rawBody).digest('hex');
    if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
      return res.status(401).json({ error: 'Invalid Paystack webhook signature.' });
    }

    try {
      const event = JSON.parse(rawBody.toString('utf8'));
      if (event.event === 'charge.success' && event.data?.reference) {
        const ref = String(event.data.reference);
        const amountNgn = Math.round(Number(event.data.amount || 0) / 100);
        const orderId = String(event.data.metadata?.orderId || 'unknown');
        const planId = event.data.metadata?.planId ? String(event.data.metadata.planId) : undefined;
        const receipt = signReceipt(ref, orderId, amountNgn, 'paystack');
        const isNew = writeLedgerEntry({
          reference: ref,
          gateway: 'paystack',
          orderId,
          planId,
          amount: amountNgn,
          status: 'verified',
          verifiedAt: new Date().toISOString(),
          receipt,
          rawSummary: `Paystack webhook ${event.event} (${event.data.channel || 'card'})`,
        });
        return res.status(200).json({ received: true, duplicate: !isNew });
      }
      return res.status(200).json({ received: true });
    } catch {
      return res.status(400).json({ error: 'Malformed webhook payload.' });
    }
  }
);

app.post(
  '/api/webhooks/credably',
  express.raw({ type: 'application/json' }),
  (req: Request, res: Response) => {
    const secret = process.env.CREDABLY_WEBHOOK_SECRET || process.env.CREDABLY_SECRET_KEY;
    if (!secret) {
      return res.status(503).json({ error: 'Credably webhook secret not configured.' });
    }
    const sig = req.headers['x-credably-signature'];
    if (typeof sig !== 'string') {
      return res.status(400).json({ error: 'Missing Credably signature header.' });
    }
    const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from(JSON.stringify(req.body || {}));
    const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
    if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
      return res.status(401).json({ error: 'Invalid Credably webhook signature.' });
    }

    try {
      const event = JSON.parse(rawBody.toString('utf8'));
      const status = String(event.status || event.event || '').toLowerCase();
      if ((status === 'approved' || status === 'completed' || status === 'transaction.approved') && event.reference) {
        const ref = String(event.reference);
        const amountNgn = Number(event.amount || 0);
        const orderId = String(event.metadata?.orderId || event.orderId || 'unknown');
        const receipt = signReceipt(ref, orderId, amountNgn, 'credably');
        const isNew = writeLedgerEntry({
          reference: ref,
          gateway: 'credably',
          orderId,
          amount: amountNgn,
          status: 'verified',
          verifiedAt: new Date().toISOString(),
          receipt,
          rawSummary: `Credably webhook ${status}`,
        });
        return res.status(200).json({ received: true, duplicate: !isNew });
      }
      return res.status(200).json({ received: true });
    } catch {
      return res.status(400).json({ error: 'Malformed Credably webhook payload.' });
    }
  }
);

// Standard JSON parser for all remaining API routes
app.use(express.json({ limit: '8mb' }));

// Public gateway readiness status (no secrets leaked)
app.get('/api/payments/config', (_req: Request, res: Response) => {
  res.json({
    paystackConfigured: Boolean(process.env.PAYSTACK_SECRET_KEY && process.env.VITE_PAYSTACK_PUBLIC_KEY),
    paystackPublicKey: process.env.VITE_PAYSTACK_PUBLIC_KEY || null,
    credablyConfigured: Boolean(process.env.CREDABLY_MERCHANT_ID && process.env.CREDABLY_SECRET_KEY),
    credablyApiUrl: process.env.CREDABLY_API_URL || 'https://api.credably.com/v1',
    bankTransferConfigured: true,
    paySmallSmallConfigured: true,
    minimumDepositPercent: 30,
  });
});

// PaySmallSmall server-side schedule & validation calculator
app.post('/api/payments/paysmallsmall/calculate', (req: Request, res: Response) => {
  const totalAmount = Number(req.body?.totalAmount);
  const depositPercent = Number(req.body?.depositPercent);
  const schedule = String(req.body?.schedule || 'monthly');
  const durationCount = Math.max(1, Math.min(24, Math.floor(Number(req.body?.instalmentCount || 3))));

  if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
    return res.status(400).json({ error: 'Valid positive order total is required.' });
  }
  if (!Number.isFinite(depositPercent) || depositPercent < 30 || depositPercent > 90) {
    return res.status(400).json({
      error: 'PaySmallSmall requires a minimum initial deposit of 30% of the product price.',
    });
  }
  if (!['daily', 'weekly', 'monthly'].includes(schedule)) {
    return res.status(400).json({ error: 'Schedule must be daily, weekly, or monthly.' });
  }

  const initialDeposit = Math.ceil((totalAmount * depositPercent) / 100);
  const remainingBalance = Math.max(0, totalAmount - initialDeposit);
  const instalmentAmount = Math.ceil(remainingBalance / durationCount);

  const now = new Date();
  const nextDate = new Date(now);
  if (schedule === 'daily') nextDate.setDate(now.getDate() + 1);
  else if (schedule === 'weekly') nextDate.setDate(now.getDate() + 7);
  else nextDate.setMonth(now.getMonth() + 1);

  res.json({
    totalAmount,
    depositPercent,
    initialDeposit,
    remainingBalance,
    schedule,
    instalmentCount: durationCount,
    instalmentAmount,
    nextDueDate: nextDate.toISOString().split('T')[0],
    releasePolicy: 'Products cannot be released, collected, or delivered until 100% payment is verified.',
  });
});

// Initialize Paystack transaction
app.post('/api/payments/paystack/initialize', requireAuth, async (req: AuthRequest, res: Response) => {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return res.status(503).json({
      error:
        'Live Paystack checkout requires PAYSTACK_SECRET_KEY and VITE_PAYSTACK_PUBLIC_KEY in server environment variables.',
      missingCredentials: ['PAYSTACK_SECRET_KEY', 'VITE_PAYSTACK_PUBLIC_KEY'],
    });
  }

  const { email, amountNgn, orderId, planId, callbackUrl, purpose } = req.body || {};
  if (!email || !amountNgn || Number(amountNgn) <= 0 || !orderId) {
    return res.status(400).json({ error: 'email, positive amountNgn, and orderId are required.' });
  }

  const reference = `TSA-PS-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
  const safeCallback =
    typeof callbackUrl === 'string' && callbackUrl.startsWith(baseUrl)
      ? callbackUrl
      : `${baseUrl}/?checkout_callback=paystack&orderId=${encodeURIComponent(String(orderId))}`;

  try {
    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: String(email),
        amount: Math.round(Number(amountNgn) * 100),
        currency: 'NGN',
        reference,
        callback_url: safeCallback,
        metadata: {
          orderId: String(orderId),
          planId: planId ? String(planId) : undefined,
          userId: req.user?.uid,
          purpose: purpose || 'order_payment',
        },
      }),
    });
    const payload = await response.json();
    if (!response.ok || !payload.status) {
      return res.status(502).json({ error: payload.message || 'Paystack initialization failed.' });
    }
    return res.json({
      authorizationUrl: payload.data.authorization_url,
      accessCode: payload.data.access_code,
      reference: payload.data.reference,
    });
  } catch (err: unknown) {
    console.error('Paystack init error:', err);
    return res.status(502).json({ error: 'Unable to reach Paystack API.' });
  }
});

// Verify Paystack transaction server-side with duplicate protection
app.post('/api/payments/paystack/verify', requireAuth, async (req: AuthRequest, res: Response) => {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return res.status(503).json({
      error: 'PAYSTACK_SECRET_KEY is not configured. Server cannot verify Paystack transactions.',
      missingCredentials: ['PAYSTACK_SECRET_KEY'],
    });
  }

  const { reference, expectedAmountNgn, orderId, planId } = req.body || {};
  if (!reference || !orderId) {
    return res.status(400).json({ error: 'reference and orderId are required.' });
  }

  const existing = readLedger()[String(reference)];
  if (existing) {
    return res.json({
      verified: existing.status === 'verified',
      duplicate: true,
      reference: existing.reference,
      amount: existing.amount,
      receipt: existing.receipt,
      verifiedAt: existing.verifiedAt,
    });
  }

  try {
    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(String(reference))}`,
      {
        headers: {
          Authorization: `Bearer ${secretKey}`,
        },
      }
    );
    const payload = await response.json();
    if (!response.ok || !payload.status || payload.data?.status !== 'success') {
      return res.status(400).json({
        verified: false,
        error: payload.data?.gateway_response || payload.message || 'Transaction not verified as paid.',
      });
    }

    const paidNgn = Math.round(Number(payload.data.amount || 0) / 100);
    if (expectedAmountNgn && paidNgn < Math.floor(Number(expectedAmountNgn))) {
      return res.status(400).json({
        verified: false,
        error: `Verified amount ₦${paidNgn.toLocaleString()} is less than expected ₦${Number(expectedAmountNgn).toLocaleString()}.`,
      });
    }

    const receipt = signReceipt(String(reference), String(orderId), paidNgn, 'paystack');
    writeLedgerEntry({
      reference: String(reference),
      gateway: 'paystack',
      orderId: String(orderId),
      planId: planId ? String(planId) : undefined,
      amount: paidNgn,
      status: 'verified',
      verifiedAt: new Date().toISOString(),
      receipt,
      rawSummary: `Paystack ${payload.data.channel || 'payment'} verified`,
    });

    return res.json({
      verified: true,
      duplicate: false,
      reference: String(reference),
      amount: paidNgn,
      receipt,
      channel: payload.data.channel,
      paidAt: payload.data.paid_at,
    });
  } catch (err: unknown) {
    console.error('Paystack verify error:', err);
    return res.status(502).json({ error: 'Failed to communicate with Paystack verification API.' });
  }
});

// Initialize Credably Buy Now, Pay Later checkout session
app.post('/api/payments/credably/initialize', requireAuth, async (req: AuthRequest, res: Response) => {
  const merchantId = process.env.CREDABLY_MERCHANT_ID;
  const secretKey = process.env.CREDABLY_SECRET_KEY;
  const apiUrl = process.env.CREDABLY_API_URL || 'https://api.credably.com/v1';

  if (!merchantId || !secretKey) {
    return res.status(503).json({
      error:
        'Live Credably Buy Now, Pay Later requires CREDABLY_MERCHANT_ID and CREDABLY_SECRET_KEY in server environment variables.',
      missingCredentials: ['CREDABLY_MERCHANT_ID', 'CREDABLY_SECRET_KEY'],
    });
  }

  const { orderId, orderNumber, amountNgn, customer, items, redirectUrl } = req.body || {};
  if (!orderId || !amountNgn || Number(amountNgn) <= 0 || !customer?.email) {
    return res.status(400).json({ error: 'orderId, positive amountNgn, and customer details are required.' });
  }

  const reference = `TSA-CRD-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
  const callbackUrl =
    typeof redirectUrl === 'string' && redirectUrl.startsWith(baseUrl)
      ? redirectUrl
      : `${baseUrl}/?checkout_callback=credably&orderId=${encodeURIComponent(String(orderId))}&reference=${encodeURIComponent(reference)}`;

  try {
    const response = await fetch(`${apiUrl}/checkout/sessions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'X-Merchant-Id': merchantId,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        merchant_id: merchantId,
        reference,
        amount: Number(amountNgn),
        currency: 'NGN',
        customer: {
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
        },
        items: Array.isArray(items) ? items : [],
        redirect_url: callbackUrl,
        webhook_url: `${baseUrl}/api/webhooks/credably`,
        metadata: {
          orderId: String(orderId),
          orderNumber: String(orderNumber || orderId),
          userId: req.user?.uid,
        },
      }),
    });

    const payload = await response.json();
    if (!response.ok || (!payload.checkout_url && !payload.data?.checkout_url)) {
      return res.status(502).json({
        error: payload.message || 'Credably BNPL checkout initialization failed.',
      });
    }

    return res.json({
      checkoutUrl: payload.checkout_url || payload.data?.checkout_url,
      reference: payload.reference || reference,
    });
  } catch (err: unknown) {
    console.error('Credably init error:', err);
    return res.status(502).json({ error: 'Unable to reach Credably Merchant API.' });
  }
});

// Verify Credably transaction after redirect callback
app.post('/api/payments/credably/verify', requireAuth, async (req: AuthRequest, res: Response) => {
  const merchantId = process.env.CREDABLY_MERCHANT_ID;
  const secretKey = process.env.CREDABLY_SECRET_KEY;
  const apiUrl = process.env.CREDABLY_API_URL || 'https://api.credably.com/v1';

  if (!merchantId || !secretKey) {
    return res.status(503).json({
      error: 'CREDABLY_MERCHANT_ID and CREDABLY_SECRET_KEY are required to verify Credably transactions.',
      missingCredentials: ['CREDABLY_MERCHANT_ID', 'CREDABLY_SECRET_KEY'],
    });
  }

  const { reference, orderId, expectedAmountNgn } = req.body || {};
  if (!reference || !orderId) {
    return res.status(400).json({ error: 'reference and orderId are required.' });
  }

  const existing = readLedger()[String(reference)];
  if (existing) {
    return res.json({
      verified: existing.status === 'verified',
      duplicate: true,
      reference: existing.reference,
      amount: existing.amount,
      receipt: existing.receipt,
      verifiedAt: existing.verifiedAt,
    });
  }

  try {
    const response = await fetch(`${apiUrl}/transactions/${encodeURIComponent(String(reference))}`, {
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'X-Merchant-Id': merchantId,
      },
    });
    const payload = await response.json();
    const status = String(payload.status || payload.data?.status || '').toLowerCase();
    if (!response.ok || !['approved', 'completed', 'paid', 'success'].includes(status)) {
      return res.status(400).json({
        verified: false,
        error: payload.message || `Credably status is "${status || 'unverified'}".`,
      });
    }

    const amount = Number(payload.amount ?? payload.data?.amount ?? expectedAmountNgn ?? 0);
    if (expectedAmountNgn && amount < Math.floor(Number(expectedAmountNgn))) {
      return res.status(400).json({
        verified: false,
        error: 'Credably approved amount does not match order total.',
      });
    }

    const receipt = signReceipt(String(reference), String(orderId), amount, 'credably');
    writeLedgerEntry({
      reference: String(reference),
      gateway: 'credably',
      orderId: String(orderId),
      amount,
      status: 'verified',
      verifiedAt: new Date().toISOString(),
      receipt,
      rawSummary: `Credably BNPL ${status}`,
    });

    return res.json({
      verified: true,
      duplicate: false,
      reference: String(reference),
      amount,
      receipt,
      status,
    });
  } catch (err: unknown) {
    console.error('Credably verify error:', err);
    return res.status(502).json({ error: 'Unable to verify Credably transaction status.' });
  }
});

// Check server webhook ledger for a reference (used when webhook arrived asynchronously)
app.get('/api/payments/ledger/:reference', requireAuth, (req: AuthRequest, res: Response) => {
  const ref = String(req.params.reference || '');
  const entry = readLedger()[ref];
  if (!entry) {
    return res.status(404).json({ found: false });
  }
  return res.json({ found: true, entry });
});

// Cloudflare R2 helpers (AWS Signature Version 4, no extra runtime dependency).
function awsEncodePath(value: string): string {
  return value.split('/').map((part) => encodeURIComponent(part).replace(/[!'()*]/g, (c) =>
    `%${c.charCodeAt(0).toString(16).toUpperCase()}`
  )).join('/');
}

function hmac(key: Buffer | string, value: string): Buffer {
  return crypto.createHmac('sha256', key).update(value, 'utf8').digest();
}

function sha256(value: Buffer | string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

async function putObjectInR2(key: string, body: Buffer, contentType: string): Promise<void> {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET_NAME || 'thermocool-showroom-products';
  const endpoint = (process.env.R2_ENDPOINT || (accountId ? `https://${accountId}.r2.cloudflarestorage.com` : '')).replace(/\/$/, '');

  if (!accountId || !accessKeyId || !secretAccessKey || !endpoint) {
    throw new Error('Cloudflare R2 is not configured. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME and R2_PUBLIC_URL in Vercel.');
  }

  const host = new URL(endpoint).host;
  const canonicalUri = `/${awsEncodePath(bucket)}/${awsEncodePath(key)}`;
  const url = `${endpoint}${canonicalUri}`;
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = sha256(body);
  const canonicalHeaders = `content-type:${contentType}\nhost:${host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`;
  const signedHeaders = 'content-type;host;x-amz-content-sha256;x-amz-date';
  const canonicalRequest = ['PUT', canonicalUri, '', canonicalHeaders, signedHeaders, payloadHash].join('\n');
  const scope = `${dateStamp}/auto/s3/aws4_request`;
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256(canonicalRequest)].join('\n');
  const dateKey = hmac(`AWS4${secretAccessKey}`, dateStamp);
  const regionKey = hmac(dateKey, 'auto');
  const serviceKey = hmac(regionKey, 's3');
  const signingKey = hmac(serviceKey, 'aws4_request');
  const signature = crypto.createHmac('sha256', signingKey).update(stringToSign).digest('hex');
  const authorization = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const response = await fetch(url, {
    method: 'PUT',
    headers: {
      Authorization: authorization,
      'Content-Type': contentType,
      'x-amz-content-sha256': payloadHash,
      'x-amz-date': amzDate,
    },
    body,
  });
  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    console.error('Cloudflare R2 upload failed:', response.status, detail.slice(0, 500));
    throw new Error(`Cloudflare R2 upload failed (HTTP ${response.status}). Check bucket access and API token permissions.`);
  }
}

// Admin image upload endpoint: authenticated uploads go directly to Cloudflare R2.
app.post('/api/admin/upload-image', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  const { filename, dataUrl } = req.body || {};
  if (typeof filename !== 'string' || typeof dataUrl !== 'string') {
    return res.status(400).json({ error: 'filename and base64 dataUrl are required.' });
  }
  const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) {
    return res.status(400).json({ error: 'Only PNG, JPEG, or WebP base64 images are permitted.' });
  }
  const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
  const contentType = ext === 'jpg' ? 'image/jpeg' : `image/${ext}`;
  const baseName = path.basename(filename, path.extname(filename)).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 60) || 'product';
  const key = `products/${Date.now()}_${crypto.randomBytes(5).toString('hex')}_${baseName}.${ext}`;
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length === 0 || buffer.length > 5 * 1024 * 1024) {
    return res.status(400).json({ error: 'Image must be larger than 0 bytes and no more than 5MB.' });
  }
  try {
    await putObjectInR2(key, buffer, contentType);
    const publicBase = (process.env.R2_PUBLIC_URL || '').replace(/\/$/, '');
    if (!publicBase) {
      return res.status(503).json({ error: 'R2 upload succeeded, but R2_PUBLIC_URL is not configured. Configure the bucket public domain before uploading product images.' });
    }
    return res.json({ url: `${publicBase}/${key.split('/').map(encodeURIComponent).join('/')}`, key, storage: 'cloudflare-r2' });
  } catch (err: unknown) {
    console.error('Admin R2 image upload error:', err);
    return res.status(503).json({ error: err instanceof Error ? err.message : 'Unable to upload image to Cloudflare R2.' });
  }
});

app.get('/api/storage/config', (_req: Request, res: Response) => {
  res.json({
    provider: 'cloudflare-r2',
    configured: Boolean(process.env.R2_ACCOUNT_ID && process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY && process.env.R2_BUCKET_NAME && process.env.R2_PUBLIC_URL),
    bucket: process.env.R2_BUCKET_NAME || 'thermocool-showroom-products',
    publicUrlConfigured: Boolean(process.env.R2_PUBLIC_URL),
  });
});

// Admin backup download endpoint
app.get('/api/admin/backup-export', requireAuth, requireAdmin, (_req: AuthRequest, res: Response) => {
  const sourceBackupPath = path.join(LEDGER_DIR, 'woocommerce-source-backup.json');
  const sourceBackup = fs.existsSync(sourceBackupPath)
    ? JSON.parse(fs.readFileSync(sourceBackupPath, 'utf8'))
    : null;
  res.json({
    exportedAt: new Date().toISOString(),
    paymentLedger: readLedger(),
    sourceBackupSummary: sourceBackup
      ? {
          exportedAt: sourceBackup.exportedAt,
          categoryCount: sourceBackup.categories?.length || 0,
          productCount: sourceBackup.products?.length || 0,
        }
      : null,
  });
});

// Serve static assets from public/ (including /migrated/... and /uploads/...)
app.use(express.static(path.resolve(__dirname, 'public')));

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Thermocool Showroom Abuja server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
