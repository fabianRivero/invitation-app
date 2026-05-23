'use server';

import { registerUseCase } from '../../application/use-cases/register';
import { PrismaUserRepository } from '../../infrastructure/prisma-user-repository';

export async function handleRegister(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  if (!email || !name) {
    return { success: false, error: 'Name and email are required' };
  }

  const repo = new PrismaUserRepository();

  try {
    await registerUseCase(repo, { name, email, password });
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message || 'Failed to register' };
  }
}
