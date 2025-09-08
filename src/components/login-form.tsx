'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface LoginFormProps {
  onLogin: (role: 'user' | 'admin' | 'driver') => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value;
    if (email.includes('admin')) {
      onLogin('admin');
    } else if (email.includes('driver')) {
      onLogin('driver');
    }
    else {
      onLogin('user');
    }
  };


  return (
    <div className="bg-gray-900 bg-opacity-80 p-8 rounded-2xl card-style w-full max-w-sm animate-[fadeDown_0.6s_ease]">
      <h2 className="text-2xl font-bold text-green-400 mb-6 text-center">
        Login
      </h2>
      <form id="loginForm" className="space-y-4" onSubmit={handleLogin}>
        <div>
          <label className="block text-sm mb-1">Email</label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white"
            required
            defaultValue="user@example.com"
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Password</label>
          <Input
            id="password"
            type="password"
            placeholder="Enter password"
            className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white"
            required
            defaultValue="password"
          />
        </div>
        <Button
          type="submit"
          className="w-full py-2 rounded-lg bg-green-500 hover:bg-green-600 text-black font-bold shadow-lg"
        >
          Login
        </Button>
        <Button
          type="button"
          id="registerBtn"
          className="w-full py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-white"
        >
          Register
        </Button>
      </form>
    </div>
  );
}
