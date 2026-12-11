import firebaseConfig from '../firebase-applet-config.json' with { type: 'json' };

export async function verifyFirebaseIdToken(token: string): Promise<{uid:string;email:string}> {
  if (!token) throw Object.assign(new Error('Please sign in again.'), { status: 401 });
  const apiKey = String(process.env.FIREBASE_WEB_API_KEY || firebaseConfig.apiKey || '').trim();
  if (!apiKey) throw Object.assign(new Error('Firebase authentication is not configured.'), { status: 503 });
  const response = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + encodeURIComponent(apiKey), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken: token }),
    signal: AbortSignal.timeout(12000),
  });
  const data:any = await response.json().catch(() => ({}));
  const user = Array.isArray(data.users) ? data.users[0] : null;
  if (!response.ok || !user) throw Object.assign(new Error('Your sign-in session is invalid or expired. Please sign in again.'), { status: 401 });
  return { uid: String(user.localId || ''), email: String(user.email || '').toLowerCase() };
}
