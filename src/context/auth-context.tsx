"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useToast } from "@/hooks/use-toast";
import { useRouter } from 'next/navigation';

interface User {
  name: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, role: string, name?: string) => void;
  logout: () => void;
  signup: (email: string, name: string, role: string) => void;
  isAuthDialogOpen: boolean;
  setAuthDialogOpen: (isOpen: boolean) => void;
  authDialogTab: 'login' | 'signup';
  setAuthDialogTab: (tab: 'login' | 'signup') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthDialogOpen, setAuthDialogOpen] = useState(false);
  const [authDialogTab, setAuthDialogTab] = useState<'login' | 'signup'>('login');
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('statwiseUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    // Add a default admin user if none exist for demo purposes
    if (!localStorage.getItem('statwiseUsers')) {
        const demoUsers = [{ email: 'admin@statwise.com', name: 'Admin', role: 'admin' }];
        localStorage.setItem('statwiseUsers', JSON.stringify(demoUsers));
    }
    setLoading(false);

  }, []);

  const login = (email: string, role: string, name?: string) => {
    // If trying to log in as admin, enforce the admin email
    if (role === 'admin' && email !== 'admin@statwise.com') {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "You are not authorized to log in as an admin.",
      });
      return;
    }
  
    const allUsers: User[] = JSON.parse(localStorage.getItem('statwiseUsers') || '[]');
    const existingUser = allUsers.find(u => u.email === email);
  
    let finalRole = role;
    if (role === 'user') {
      finalRole = existingUser?.role || 'user';
    }
  
    const newUser: User = { 
      email, 
      name: name || existingUser?.name || email.split('@')[0], 
      role: finalRole
    };
  
    localStorage.setItem('statwiseUser', JSON.stringify(newUser));
    setUser(newUser);
    setAuthDialogOpen(false);
    toast({
      title: "Login Successful",
      description: `Welcome back, ${newUser.name}!`,
    });
  };

  const logout = () => {
    localStorage.removeItem('statwiseUser');
    setUser(null);
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
    router.push('/');
    router.refresh();
  };

  const signup = (email: string, name: string, role: string) => {
    const allUsers: User[] = JSON.parse(localStorage.getItem('statwiseUsers') || '[]');
    if(allUsers.some(u => u.email === email)) {
        toast({
            variant: "destructive",
            title: "Signup Failed",
            description: "A user with this email already exists.",
        });
        return;
    }
    
    const newUser: User = { email, name, role };
    allUsers.push(newUser);
    localStorage.setItem('statwiseUsers', JSON.stringify(allUsers));
    login(email, role, name);
    router.push('/');
    router.refresh();
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, signup, isAuthDialogOpen, setAuthDialogOpen, authDialogTab, setAuthDialogTab }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
