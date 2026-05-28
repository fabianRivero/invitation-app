import React from 'react';
import { handleRegister } from '@/modules/users/presentation/actions/auth-actions';

export default function RegisterPage() {
  return (
    <div>
      <h1>Register</h1>
      <form action={handleRegister as any}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" required />
        
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />
        
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required />
        
        <button type="submit">Sign up</button>
      </form>
    </div>
  );
}
