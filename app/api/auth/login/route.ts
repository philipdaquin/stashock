import { NextRequest, NextResponse } from 'next/server';
import { setFirebaseSession } from '@/lib/auth/session-firebase';
import { verifyIdToken } from '@/lib/auth/firebase';
import { createUserFromFirebase } from '@/lib/services/user-service';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { idToken, rememberMe } = body;

    if (!idToken) {
      return NextResponse.json(
        { error: 'ID token is required' },
        { status: 400 }
      );
    }

    // Verify the token and decode user info
    const decodedToken = await verifyIdToken(idToken);

    // Ensure user exists in the database (create if first login)
    await createUserFromFirebase({
      firebaseUid: decodedToken.uid,
      email: decodedToken.email as string,
      name: decodedToken.name as string | undefined,
      photoURL: decodedToken.picture as string | undefined,
      emailVerified: (decodedToken.email_verified as boolean) || false,
    });

    // Set the Firebase session cookie
    await setFirebaseSession(idToken, rememberMe ?? true);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error setting session:', error);
    return NextResponse.json(
      { error: 'Failed to set session' },
      { status: 500 }
    );
  }
}
