import { db } from '../db/drizzle';
import { inventoryItems, type InventoryItem, type NewInventoryItem } from '../db/schema';
import { eq, and, sql, desc } from 'drizzle-orm';

export async function getInventoryByTeam(teamId: number): Promise<InventoryItem[]> {
  return db
    .select()
    .from(inventoryItems)
    .where(eq(inventoryItems.teamId, teamId))
    .orderBy(desc(inventoryItems.updatedAt));
}

export async function getInventoryItemById(id: number): Promise<InventoryItem | undefined> {
  const result = await db
    .select()
    .from(inventoryItems)
    .where(eq(inventoryItems.id, id))
    .limit(1);
  return result[0];
}

export async function createInventoryItem(
  item: NewInventoryItem
): Promise<InventoryItem> {
  const result = await db
    .insert(inventoryItems)
    .values(item)
    .returning();
  return result[0];
}

export async function updateInventoryItem(
  id: number,
  item: Partial<NewInventoryItem>
): Promise<InventoryItem | undefined> {
  const result = await db
    .update(inventoryItems)
    .set({ ...item, updatedAt: new Date() })
    .where(eq(inventoryItems.id, id))
    .returning();
  return result[0];
}

export async function deleteInventoryItem(id: number): Promise<boolean> {
  const result = await db
    .delete(inventoryItems)
    .where(eq(inventoryItems.id, id))
    .returning();
  return result.length > 0;
}

export async function updateQuantity(
  id: number,
  delta: number
): Promise<InventoryItem | undefined> {
  const result = await db
    .update(inventoryItems)
    .set({
      quantity: sql`${inventoryItems.quantity} + ${delta}`,
      updatedAt: new Date(),
    })
    .where(eq(inventoryItems.id, id))
    .returning();
  return result[0];
}

export async function getInventoryStats(teamId: number) {
  const items = await db
    .select({
      totalItems: inventoryItems.quantity,
      costPrice: inventoryItems.costPrice,
      sellPrice: inventoryItems.sellPrice,
    })
    .from(inventoryItems)
    .where(eq(inventoryItems.teamId, teamId));

  const totalQuantity = items.reduce((sum, item) => sum + (item.totalItems || 0), 0);
  const totalCost = items.reduce(
    (sum, item) => sum + (item.costPrice || 0) * (item.totalItems || 0),
    0
  );
  const totalValue = items.reduce(
    (sum, item) => sum + (item.sellPrice || 0) * (item.totalItems || 0),
    0
  );
  const potentialProfit = totalValue - totalCost;

  return {
    totalItems: totalQuantity,
    totalCostCents: totalCost,
    totalValueCents: totalValue,
    potentialProfitCents: potentialProfit,
    itemCount: items.length,
  };
}