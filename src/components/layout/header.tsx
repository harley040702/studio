'use client';

import { Button } from '@/components/ui/button';

interface HeaderProps {
  isLoggedIn: boolean;
  onLogout: () => void;
  isAdmin: boolean;
  isDriver: boolean;
  userEmail?: string | null;
}

export default function Header({ isLoggedIn, onLogout, isAdmin, isDriver, userEmail }: HeaderProps) {
  
  const welcomeMessage = () => {
    if (!isLoggedIn) return null;

    let roleBadge = null;
    if (isAdmin) {
      roleBadge = <span className="ml-2 px-2 py-1 bg-green-600 text-black rounded text-xs font-bold animate-pulse">Admin</span>;
    }

    const welcomeText = isAdmin ? `Welcome, Admin` : isDriver ? 'Welcome, Driver' : 'Welcome';
    
    return (
       <span id="userWelcome" className="text-green-300 text-xs sm:text-sm hidden md:inline">
          {welcomeText} ({userEmail}) {roleBadge}
       </span>
    )
  }

  return (
    <header className="header-style py-4 md:py-6 flex justify-between items-center px-4 md:px-6">
      <h1 className="text-xl md:text-3xl font-bold text-green-400 uppercase tracking-widest">
        MODULAR MAJESTICS
      </h1>
      <div className="flex items-center gap-2 md:gap-4">
        {isLoggedIn && (
           <>
            {welcomeMessage()}
            <Button
              id="logoutBtn"
              onClick={onLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 md:px-4 md:py-2 rounded-lg text-sm"
            >
              Logout
            </Button>
           </>
        )}
      </div>
    </header>
  );
}
