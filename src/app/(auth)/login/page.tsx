import React from 'react';

export default function LoginPage() {
  return (
    <div>
      <h1>Login</h1>
      <form>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required />
        
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required />
        
        <button type="submit">Sign in</button>
      </form>
    </div>
  );
}
