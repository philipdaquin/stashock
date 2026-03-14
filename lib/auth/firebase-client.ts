import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  OAuthProvider,
  signOut,
  onAuthStateChanged,
  User,
  sendPasswordResetEmail as firebaseSendPasswordResetEmail,
  verifyPasswordResetCode,
  confirmPasswordReset,
  applyActionCode,
  sendEmailVerification as firebaseSendEmailVerification
} from 'firebase/auth';
import { 
  getFirestore, 
  Firestore 
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase only on client side
let app: FirebaseApp | undefined;
let auth: ReturnType<typeof getAuth> | undefined;
let db: Firestore | undefined;

export function getFirebaseClient() {
  if (typeof window === 'undefined') {
    throw new Error('Firebase client can only be used on the client side');
  }

  if (!app && typeof window !== 'undefined') {
    app = initializeApp(firebaseConfig);
  }

  if (!auth && app) {
    auth = getAuth(app);
  }

  if (!db && app) {
    db = getFirestore(app);
  }

  if (!app || !auth || !db) {
    throw new Error('Failed to initialize Firebase');
  }

  return { app, auth, db };
}

// Auth providers
const googleProvider = new GoogleAuthProvider();
const appleProvider = new OAuthProvider('apple.com');

// Add scopes
googleProvider.addScope('profile');
googleProvider.addScope('email');
appleProvider.addScope('email');
appleProvider.addScope('name');

// Sign in with email/password
export async function signInWithEmail(email: string, password: string) {
  const { auth } = getFirebaseClient();
  return signInWithEmailAndPassword(auth, email, password);
}

// Sign up with email/password
export async function signUpWithEmail(email: string, password: string) {
  const { auth } = getFirebaseClient();
  return createUserWithEmailAndPassword(auth, email, password);
}

// Sign in with Google
export async function signInWithGoogle() {
  const { auth } = getFirebaseClient();
  return signInWithPopup(auth, googleProvider);
}

// Sign in with Apple
export async function signInWithApple() {
  const { auth } = getFirebaseClient();
  return signInWithPopup(auth, appleProvider);
}

// Sign out
export async function signOutUser() {
  const { auth } = getFirebaseClient();
  return signOut(auth);
}

// Password reset
export async function sendPasswordReset(email: string) {
  const { auth } = getFirebaseClient();
  return firebaseSendPasswordResetEmail(auth, email);
}

export async function validatePasswordResetCode(code: string) {
  const { auth } = getFirebaseClient();
  return verifyPasswordResetCode(auth, code);
}

export async function completePasswordReset(code: string, newPassword: string) {
  const { auth } = getFirebaseClient();
  return confirmPasswordReset(auth, code, newPassword);
}

export async function verifyEmailActionCode(code: string) {
  const { auth } = getFirebaseClient();
  return applyActionCode(auth, code);
}

export async function sendVerificationEmailToCurrentUser() {
  const { auth } = getFirebaseClient();

  if (!auth.currentUser) {
    throw new Error('You need to be signed in to verify your email.');
  }

  return firebaseSendEmailVerification(auth.currentUser, {
    url: `${window.location.origin}/verify-email`,
    handleCodeInApp: false,
  });
}

// Get ID token
export async function getIdToken(user: User): Promise<string> {
  return user.getIdToken();
}

// Get current user
export function getCurrentUser() {
  const { auth } = getFirebaseClient();
  return auth.currentUser;
}

// Auth state observer
export function onAuthChange(callback: (user: User | null) => void) {
  const { auth } = getFirebaseClient();
  return onAuthStateChanged(auth, callback);
}

export { googleProvider, appleProvider };
