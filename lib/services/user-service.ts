import { userRepository } from '@/lib/repositories/user-repository';
import { teamRepository } from '@/lib/repositories/team-repository';
import type { NewUser } from '@/lib/db/schema';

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
  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
    if (!existingUser.firebaseUid) {
      await userRepository.updateById(existingUser.id, {
        firebaseUid,
        photoURL: photoURL || existingUser.photoURL,
        emailVerified: emailVerified || existingUser.emailVerified,
        updatedAt: new Date(),
      });
    }
    return existingUser;
  }

  const newUser = await userRepository.create({
    firebaseUid,
    email,
    name,
    photoURL,
    emailVerified,
    authProvider: 'firebase',
  });

  await createDefaultTeam(newUser);

  return newUser;
}

export async function createDefaultTeam(user: { id: number; name?: string | null }) {
  const teamName = user.name ? `${user.name}'s Team` : 'My Team';

  const team = await teamRepository.create({
    name: teamName,
  });

  await teamRepository.addMember(team.id, user.id, 'owner');

  return team;
}

export async function getUserByFirebaseUid(firebaseUid: string) {
  return userRepository.findWithTeamsByFirebaseUid(firebaseUid);
}

export async function getUserByEmail(email: string) {
  return userRepository.findWithTeamsByEmail(email);
}

export async function updateUserFromFirebase(
  firebaseUid: string,
  data: {
    name?: string;
    photoURL?: string;
    emailVerified?: boolean;
  }
) {
  await userRepository.updateByFirebaseUid(firebaseUid, {
    ...data,
    updatedAt: new Date(),
  });
}