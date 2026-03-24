import { cookies } from 'next/headers';
import { verifyIdToken } from './firebase';
import { Env } from 'config/config';

const SESSION_COOKIE_NAME = 'firebase-session';

export interface FirebaseSession {
  uid: string;
  email?: string;
  emailVerified: boolean;
  displayName?: string;
  photoURL?: string;
}

export async function getFirebaseSession(): Promise<FirebaseSession | null> {
  // cookies() must be outside try/catch so React's PPR postpone signal can propagate
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionCookie) {
    return null;
  }

  try {
    const decodedToken = await verifyIdToken(sessionCookie);
    return {
      uid: decodedToken.uid,
      email: decodedToken.email as string | undefined,
      emailVerified: decodedToken.email_verified as boolean || false,
      displayName: decodedToken.name as string | undefined,
      photoURL: decodedToken.picture as string | undefined,
    };
  } catch (error) {
    console.error('Error verifying session:', error);
    return null;
  }
}

export async function setFirebaseSession(idToken: string, rememberMe: boolean = true) {
  const cookieStore = await cookies();
  
  // Set cookie expiration based on remember me
  const maxAge = rememberMe ? 60 * 60 * 24 * 14 : 60 * 60 * 24; // 14 days or 1 day
  
  cookieStore.set(SESSION_COOKIE_NAME, idToken, {
    httpOnly: true,
    secure: Env.isProduction,
    sameSite: 'lax',
    maxAge,
    path: '/',
  });
}

export async function clearFirebaseSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentUser() {
  return await getFirebaseSession();
}
