
'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { auth } from '@/lib/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import Image from 'next/image';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');


  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError("Enter email and password.");
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleRegister = async () => {
    setError('');
     if (!email || !password) {
      setError("Enter email and password.");
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account created, you can now login.");
    } catch (err: any) {
      setError(err.message);
    }
  };


  return (
    <div className="bg-gray-900 bg-opacity-80 p-8 rounded-2xl card-style w-full max-w-sm animate-[fadeDown_0.6s_ease]">
      <div className="flex justify-center mb-6">
        <Image src="/logo.png" alt="Modular Majestics Logistic Logo" width={150} height={150} />
      </div>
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
          onClick={handleRegister}
          className="w-full py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-white"
        >
          Register
        </Button>
      </form>
    </div>
  );
}
