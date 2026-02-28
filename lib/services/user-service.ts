import { db } from '@/lib/db/drizzle';
import { users, teams, teamMembers } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';

export interface CreateUserFromFirebaseParams {
  firebaseUid: string;
  email: string;
  name?: string;
  photoURL?: string;
  emailVerified?: boolean;
}

export async function createUserFromFirebase({
  firebaseUid,
  email,
  name,
  photoURL,
  emailVerified = false,
}: CreateUserFromFirebaseParams) {
  // Check if user already exists by email
  const existingUser = await db.query.users.findFirst({
    where: eq(users.email, email),
  });

  if (existingUser) {
    // Update existing user with Firebase UID if not already set
    if (!existingUser.firebaseUid) {
      await db
        .update(users)
        .set({
          firebaseUid,
          photoURL: photoURL || existingUser.photoURL,
          emailVerified: emailVerified || existingUser.emailVerified,
          updatedAt: new Date(),
        })
        .where(eq(users.id, existingUser.id));
    }
    return existingUser;
  }

  // Create new user
  const [newUser] = await db
    .insert(users)
    .values({
      firebaseUid,
      email,
      name,
      photoURL,
      emailVerified,
      authProvider: 'firebase',
    })
    .returning();

  // Create default team for the user
  await createDefaultTeam(newUser);

  return newUser;
}

export async function createDefaultTeam(user: { id: number; name?: string | null }) {
  const teamName = user.name ? `${user.name}'s Team` : 'My Team';

  const [team] = await db
    .insert(teams)
    .values({
      name: teamName,
    })
    .returning();

  // Add user as team owner
  await db.insert(teamMembers).values({
    userId: user.id,
    teamId: team.id,
    role: 'owner',
  });

  return team;
}

export async function getUserByFirebaseUid(firebaseUid: string) {
  return db.query.users.findFirst({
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

export async function getUserByEmail(email: string) {
  return db.query.users.findFirst({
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

export async function updateUserFromFirebase(
  firebaseUid: string,
  data: {
    name?: string;
    photoURL?: string;
    emailVerified?: boolean;
  }
) {
  await db
    .update(users)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(users.firebaseUid, firebaseUid));
}
