import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

function required(name: string): string {
  const value = String(process.env[name] || '').trim();
  if (!value) throw new Error(name + ' is not configured in Vercel.');
  return value;
}

let client: S3Client | undefined;
function getClient(): S3Client {
  if (!client) {
    client = new S3Client({
      region: 'auto',
      endpoint: 'https://' + required('R2_ACCOUNT_ID') + '.r2.cloudflarestorage.com',
      credentials: {
        accessKeyId: required('R2_ACCESS_KEY_ID'),
        secretAccessKey: required('R2_SECRET_ACCESS_KEY')
      }
    });
  }
  return client;
}

export async function putR2Object(input: {
  key: string;
  body: Buffer;
  contentType: string;
  metadata?: Record<string, string>;
}): Promise<void> {
  await getClient().send(new PutObjectCommand({
    Bucket: required('R2_BUCKET_NAME'),
    Key: input.key,
    Body: input.body,
    ContentType: input.contentType,
    Metadata: input.metadata
  }));
}
