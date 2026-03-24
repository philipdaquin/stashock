import { and, eq, isNull, sql } from 'drizzle-orm';
import { BaseRepository } from './shared';
import { users, teams, teamMembers, type NewUser } from '@/lib/db/schema';

class UserRepository extends BaseRepository {
  findById(userId: number) {
    return this.database.query.users.findFirst({
      where: and(eq(users.id, userId), isNull(users.deletedAt)),
    });
  }

  findByEmail(email: string) {
    return this.database.query.users.findFirst({
      where: eq(users.email, email),
    });
  }

  findByFirebaseUid(firebaseUid: string) {
    return this.database.query.users.findFirst({
      where: eq(users.firebaseUid, firebaseUid),
    });
  }

  findWithTeamByEmail(email: string) {
    return this.database
      .select({
        user: users,
        team: teams,
      })
      .from(users)
      .leftJoin(teamMembers, eq(users.id, teamMembers.userId))
      .leftJoin(teams, eq(teamMembers.teamId, teams.id))
      .where(eq(users.email, email))
      .limit(1);
  }

  findWithTeamByUserId(userId: number) {
    return this.database
      .select({
        user: users,
        teamId: teamMembers.teamId,
      })
      .from(users)
      .leftJoin(teamMembers, eq(users.id, teamMembers.userId))
      .where(eq(users.id, userId))
      .limit(1);
  }

  findWithTeamsByFirebaseUid(firebaseUid: string) {
    return this.database.query.users.findFirst({
      where: eq(users.firebaseUid, firebaseUid),
      with: {
        teamMembers: {
          with: {
            team: true,
          },
        },
      },
    });
  }

  findWithTeamsByEmail(email: string) {
    return this.database.query.users.findFirst({
      where: eq(users.email, email),
      with: {
        teamMembers: {
          with: {
            team: true,
          },
        },
      },
    });
  }

  async create(newUser: NewUser) {
    const [createdUser] = await this.database.insert(users).values(newUser).returning();
    return createdUser;
  }

  updateById(userId: number, values: Partial<typeof users.$inferInsert>) {
    return this.database.update(users).set(values).where(eq(users.id, userId));
  }

  updateByFirebaseUid(
    firebaseUid: string,
    values: Partial<typeof users.$inferInsert>
  ) {
    return this.database
      .update(users)
      .set(values)
      .where(eq(users.firebaseUid, firebaseUid));
  }

  async softDelete(userId: number) {
    await this.database
      .update(users)
      .set({
        deletedAt: sql`CURRENT_TIMESTAMP`,
        email: sql`CONCAT(email, '-', id, '-deleted')`,
      })
      .where(eq(users.id, userId));
  }
}

export const userRepository = new UserRepository();
