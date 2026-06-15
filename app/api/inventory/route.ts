import { NextRequest, NextResponse } from 'next/server';
import { getSession } from '@/lib/auth/session';
import {
  getInventoryByTeam,
  createInventoryItem,
  getInventoryStats,
} from '@/lib/repositories/inventory-repository';
import { type NewInventoryItem } from '@/lib/db/schema';

export async function GET() {
  try {
    const session = await getSession();
    if (!session?.teamId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const items = await getInventoryByTeam(session.teamId);
    const stats = await getInventoryStats(session.teamId);

    return NextResponse.json({ items, stats });
  } catch (error) {
    console.error('Error fetching inventory:', error);
    return NextResponse.json(
      { error: 'Failed to fetch inventory' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session?.teamId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const item: NewInventoryItem = {
      teamId: session.teamId,
      name: body.name,
      sku: body.sku || null,
      description: body.description || null,
      quantity: body.quantity || 0,
      costPrice: body.costPriceCents || 0,
      sellPrice: body.sellPriceCents || 0,
      category: body.category || null,
      location: body.location || null,
      imageUrl: body.imageUrl || null,
    };

    const created = await createInventoryItem(item);
    return NextResponse.json(created);
  } catch (error) {
    console.error('Error creating inventory item:', error);
    return NextResponse.json(
      { error: 'Failed to create item' },
      { status: 500 }
    );
  }
}