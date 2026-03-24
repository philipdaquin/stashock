import { eq, and } from 'drizzle-orm';
import { BaseRepository } from './shared';
import { teams, teamMembers, users } from '@/lib/db/schema';

class TeamRepository extends BaseRepository {
  findById(teamId: number) {
    return this.database.query.teams.findFirst({
      where: eq(teams.id, teamId),
    });
  }

  findByStripeCustomerId(stripeCustomerId: string) {
    return this.database.query.teams.findFirst({
      where: eq(teams.stripeCustomerId, stripeCustomerId),
    });
  }

  async findByUserId(userId: number) {
    const result = await this.database
      .select({ team: teams })
      .from(teamMembers)
      .leftJoin(teams, eq(teamMembers.teamId, teams.id))
      .where(eq(teamMembers.userId, userId))
      .limit(1);
    return result[0] ?? null;
  }

  findWithMembers(teamId: number) {
    return this.database.query.teams.findFirst({
      where: eq(teams.id, teamId),
      with: {
        teamMembers: {
          with: {
            user: {
              columns: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });
  }

  async create(values: typeof teams.$inferInsert) {
    const [team] = await this.database.insert(teams).values(values).returning();
    return team;
  }

  updateById(teamId: number, values: Partial<typeof teams.$inferInsert>) {
    return this.database
      .update(teams)
      .set(values)
      .where(eq(teams.id, teamId));
  }

  async updateSubscription(
    teamId: number,
    subscriptionData: {
      stripeSubscriptionId: string | null;
      stripeProductId: string | null;
      planName: string | null;
      subscriptionStatus: string | null;
    }
  ) {
    return this.database
      .update(teams)
      .set({
        ...subscriptionData,
        updatedAt: new Date(),
      })
      .where(eq(teams.id, teamId));
  }

  addMember(teamId: number, userId: number, role: string) {
    return this.database.insert(teamMembers).values({
      teamId,
      userId,
      role,
    });
  }

  removeMember(teamId: number, userId: number) {
    return this.database
      .delete(teamMembers)
      .where(and(eq(teamMembers.teamId, teamId), eq(teamMembers.userId, userId)));
  }
}

export const teamRepository = new TeamRepository();