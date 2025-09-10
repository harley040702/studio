
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { LoaderCircle } from 'lucide-react';
import { useState } from 'react';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState<'' | 'login' | 'register'>('');


  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError("Enter email and password.");
      return;
    }
    setLoading('login');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading('');
    }
  };

  const handleRegister = async () => {
    setError('');
     if (!email || !password) {
      setError("Enter email and password.");
      return;
    }
    setLoading('register');
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account created, you can now login.");
    } catch (err: any) {
      setError(err.message);
    } finally {
        setLoading('');
    }
  };


  return (
    <div className="bg-gray-900 bg-opacity-80 p-8 rounded-2xl card-style w-full max-w-sm animate-[fadeDown_0.6s_ease]">
      <h2 className="text-2xl font-bold text-green-400 mb-6 text-center">
        Login
      </h2>
      <form id="loginForm" className="space-y-4" onSubmit={handleLogin}>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <div>
          <label className="block text-sm mb-1">Email</label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className="w-full px-3 py-2 rounded-lg bg-gray-800 text-white"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={!!loading}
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={!!loading}
          />
        </div>
        <Button
          type="submit"
          className="w-full py-2 rounded-lg bg-green-500 hover:bg-green-600 text-black font-bold shadow-lg"
          disabled={!!loading}
        >
          {loading === 'login' ? <LoaderCircle className="animate-spin" /> : 'Login'}
        </Button>
        <Button
          type="button"
          id="registerBtn"
          onClick={handleRegister}
          className="w-full py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-white"
          disabled={!!loading}
        >
          {loading === 'register' ? <LoaderCircle className="animate-spin" /> : 'Register'}
        </Button>
      </form>
    </div>
  );
}
