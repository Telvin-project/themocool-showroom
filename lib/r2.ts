import crypto from 'node:crypto';

function required(name: string): string {
  const value = String(process.env[name] || '').trim();
  if (!value) throw new Error(name + ' is not configured in Vercel.');
  return value;
}

function sha256(value: Buffer | string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function hmac(key: Buffer | string, value: string): Buffer {
  return crypto.createHmac('sha256', key).update(value).digest();
}

function awsEncode(value: string): string {
  return encodeURIComponent(value).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());
}

export async function putR2Object(input: {
  key: string;
  body: Buffer;
  contentType: string;
  cacheControl?: string;
  metadata?: Record<string, string>;
}): Promise<void> {
  const accountId = required('R2_ACCOUNT_ID');
  const accessKey = required('R2_ACCESS_KEY_ID');
  const secretKey = required('R2_SECRET_ACCESS_KEY');
  const bucket = required('R2_BUCKET_NAME');
  const endpoint = new URL('https://' + accountId + '.r2.cloudflarestorage.com');
  const path = '/' + awsEncode(bucket) + '/' + input.key.split('/').map(awsEncode).join('/');
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '') ;
  const date = amzDate.slice(0, 8);
  const payloadHash = sha256(input.body);
  const headers: Record<string, string> = {
    'cache-control': input.cacheControl || 'public, max-age=31536000, immutable',
    'content-type': input.contentType,
    host: endpoint.host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
  };
  for (const [key, value] of Object.entries(input.metadata || {})) {
    headers['x-amz-meta-' + key.toLowerCase()] = value;
  }
  const names = Object.keys(headers).sort();
  const canonicalHeaders = names.map(name => name + ':' + headers[name].trim().replace(/\s+/g, ' ') + '\n').join('');
  const signedHeaders = names.join(';');
  const canonicalRequest = ['PUT', path, '', canonicalHeaders, signedHeaders, payloadHash].join('\n');
  const scope = date + '/auto/s3/aws4_request';
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, scope, sha256(canonicalRequest)].join('\n');
  const dateKey = hmac('AWS4' + secretKey, date);
  const regionKey = hmac(dateKey, 'auto');
  const serviceKey = hmac(regionKey, 's3');
  const signingKey = hmac(serviceKey, 'aws4_request');
  const signature = crypto.createHmac('sha256', signingKey).update(stringToSign).digest('hex');
  const authorization = 'AWS4-HMAC-SHA256 Credential=' + accessKey + '/' + scope + ', SignedHeaders=' + signedHeaders + ', Signature=' + signature;
  const response = await fetch(endpoint.origin + path, {
    method: 'PUT',
    headers: { ...headers, Authorization: authorization },
    body: input.body,
  });
  if (!response.ok) {
    const detail = (await response.text()).slice(0, 500);
    throw new Error('Cloudflare R2 rejected the image upload (' + response.status + '): ' + (detail || response.statusText));
  }
}
