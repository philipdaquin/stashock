import { NextRequest, NextResponse } from 'next/server';
import { setFirebaseSession } from '@/lib/auth/session-firebase';
import { getIdToken } from '@/lib/auth/firebase-client';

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
