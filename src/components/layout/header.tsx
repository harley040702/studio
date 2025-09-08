'use client';

import { Button } from '@/components/ui/button';

interface HeaderProps {
  isLoggedIn: boolean;
  onLogout: () => void;
}

export default function Header({ isLoggedIn, onLogout }: HeaderProps) {
  return (
    <header className="header-style py-6 flex justify-between items-center px-6">
      <h1 className="text-3xl font-bold text-green-400 uppercase tracking-widest">
        MODULAR MAJESTICS LOGISTIC
      </h1>
      <div className="flex items-center gap-4">
        {isLoggedIn && (
           <>
            <span id="userWelcome" className="text-green-300">Welcome, User!</span>
            <Button
              id="logoutBtn"
              onClick={onLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
            >
              Logout
            </Button>
           </>
        )}
      </div>
    </header>
  );
}
