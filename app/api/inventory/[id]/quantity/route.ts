import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth/session';
import {
  getInventoryItemById,
  updateQuantity,
} from '@/lib/repositories/inventory-repository';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session?.teamId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const itemId = parseInt(id);
    if (isNaN(itemId)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }

    const existing = await getInventoryItemById(itemId);
    if (!existing || existing.teamId !== session.teamId) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const body = await request.json();
    const delta = body.delta;
    
    if (typeof delta !== 'number') {
      return NextResponse.json({ error: 'Delta required' }, { status: 400 });
    }

    // Prevent going below 0
    if (existing.quantity + delta < 0) {
      return NextResponse.json({ error: 'Quantity cannot be negative' }, { status: 400 });
    }

    const updated = await updateQuantity(itemId, delta);
    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error updating quantity:', error);
    return NextResponse.json({ error: 'Failed to update quantity' }, { status: 500 });
  }
}