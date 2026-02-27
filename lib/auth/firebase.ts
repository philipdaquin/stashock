import { initializeApp, getApps, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const firebaseAdminConfig = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  // Handle both Vercel and local development
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
};

// Initialize Firebase Admin only once
function initFirebaseAdmin() {
  if (getApps().length === 0) {
    initializeApp({
      credential: cert(firebaseAdminConfig),
    });
  }
}

export function getFirebaseAuth() {
  initFirebaseAdmin();
  return getAuth();
}

export function getFirebaseDb() {
  initFirebaseAdmin();
  return getFirestore();
}

// Verify Firebase ID token
export async function verifyIdToken(idToken: string) {
  const auth = getFirebaseAuth();
  return await auth.verifyIdToken(idToken);
}

// Get user by UID
export async function getUser(uid: string) {
  const auth = getFirebaseAuth();
  return await auth.getUser(uid);
}

// Create custom token for Firebase
export async function createCustomToken(uid: string) {
  const auth = getFirebaseAuth();
  return await auth.createCustomToken(uid);
}
