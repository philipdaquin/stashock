import { NextResponse } from 'next/server';
import { clearFirebaseSession } from '@/lib/auth/session-firebase';

export async function POST() {
  try {
    await clearFirebaseSession();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error clearing session:', error);
    return NextResponse.json(
      { error: 'Failed to clear session' },
      { status: 500 }
    );
  }
}
