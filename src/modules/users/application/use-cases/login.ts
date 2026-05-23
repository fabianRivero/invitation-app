import { UserRepository } from '../../domain/ports/user-repository';
import { User } from '../../domain/entities/user';

export async function loginUseCase(
  userRepo: UserRepository,
  data: { email: string; password?: string }
): Promise<User | null> {
  const user = await userRepo.findByEmail(data.email);
  if (!user) {
    return null;
  }

  // TODO: Add proper password comparison here
  if (user.passwordHash !== data.password) {
    return null;
  }

  return user;
}
