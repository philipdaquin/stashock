import { NextResponse } from 'next/server';
import { getFirebaseSession } from '@/lib/auth/session-firebase';

export async function GET() {
  try {
    const session = await getFirebaseSession();
    
    if (!session) {
      return NextResponse.json({ authenticated: false });
    }

    return NextResponse.json({
      authenticated: true,
      user: session,
    });
  } catch (error) {
    console.error('Error checking session:', error);
    return NextResponse.json(
      { authenticated: false },
      { status: 500 }
    );
  }
}
