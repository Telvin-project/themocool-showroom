import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth, type DecodedIdToken } from 'firebase-admin/auth';

// Keep the serverless helper independent of frontend JSON-module loading.
// The project ID is safe to expose and is also embedded as a fallback so
// Firebase Admin token verification can initialize consistently on Vercel.
const FIREBASE_PROJECT_ID =
  process.env.FIREBASE_PROJECT_ID ||
  process.env.GCLOUD_PROJECT ||
  'thermocool-showroom-abuj-6ba1f';

if (!getApps().length) {
  initializeApp({ projectId: FIREBASE_PROJECT_ID });
}

export async function verifyIdToken(token: string): Promise<DecodedIdToken> {
  if (!token) throw Object.assign(new Error('Please sign in again.'), { status: 401 });
  try {
    return await getAuth().verifyIdToken(token);
  } catch {
    throw Object.assign(new Error('Your sign-in session is invalid or expired. Please sign in again.'), { status: 401 });
  }
}

export const ADMIN_EMAIL = 'edushineschineduokonkwo@gmail.com';
export function requireAdmin(user: DecodedIdToken): void {
  if (String(user.email || '').toLowerCase() !== ADMIN_EMAIL) {
    throw Object.assign(new Error('Administrator privileges required.'), { status: 403 });
  }
}
