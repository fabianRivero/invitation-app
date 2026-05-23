import { UserRepository } from '../../domain/ports/user-repository';
import { User } from '../../domain/entities/user';

export async function registerUseCase(
  userRepo: UserRepository,
  data: { name: string; email: string; password?: string }
): Promise<User> {
  const existing = await userRepo.findByEmail(data.email);
  if (existing) {
    throw new Error('Email already in use');
  }

  // TODO: Add proper password hashing here
  const passwordHash = data.password ? data.password : null;

  const user = await userRepo.create({
    name: data.name,
    email: data.email,
    passwordHash,
    emailVerified: null,
    image: null,
  });

  await userRepo.updateSubscription(user.id, 'free');

  return user;
}
