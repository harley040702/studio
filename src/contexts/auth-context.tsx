
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export const adminEmails = ["harleyadlaon@gmail.com","adlaonharley@gmail.com"];
export const driverEmails = ["michael@gmail.com","bojie@gmail.com"];

interface AuthContextType {
  currentUser: User | null;
  isAdmin: boolean;
  isDriver: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  isAdmin: false,
  isDriver: false,
  loading: true,
});

export const useAuth = () => {
  return useContext(AuthContext);
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDriver, setIsDriver] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (user) {
        const email = user.email?.trim().toLowerCase() || '';
        setIsAdmin(adminEmails.map(e => e.toLowerCase()).includes(email));
        setIsDriver(driverEmails.map(e => e.toLowerCase()).includes(email));
      } else {
        setIsAdmin(false);
        setIsDriver(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const value = {
    currentUser,
    isAdmin,
    isDriver,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
