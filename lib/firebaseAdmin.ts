import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth, type DecodedIdToken } from 'firebase-admin/auth';
import firebaseConfig from '../firebase-applet-config.json';

if (!getApps().length) {
  initializeApp({ projectId: firebaseConfig.projectId });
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
