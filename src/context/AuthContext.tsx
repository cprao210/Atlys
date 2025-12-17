import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => boolean;
  signUp: (email: string, password: string, repeatPassword: string) => boolean;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Test accounts
const TEST_ACCOUNTS = {
  'demo@example.com': 'password123',
  'test@user.com': 'testpass',
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const signIn = (email: string, password: string): boolean => {
    // Check test accounts
    if (TEST_ACCOUNTS[email as keyof typeof TEST_ACCOUNTS] === password) {
      const username = email.split('@')[0];
      setUser({ email, username });
      return true;
    }
    
    // Check localStorage for registered users
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[email] && users[email].password === password) {
      setUser({ email, username: users[email].username });
      return true;
    }
    
    return false;
  };

  const signUp = (email: string, password: string, repeatPassword: string): boolean => {
    if (password !== repeatPassword) {
      return false;
    }

    const users = JSON.parse(localStorage.getItem('users') || '{}');
    if (users[email]) {
      return false; // User already exists
    }

    const username = email.split('@')[0];
    users[email] = { password, username };
    localStorage.setItem('users', JSON.stringify(users));
    
    setUser({ email, username });
    return true;
  };

  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};


