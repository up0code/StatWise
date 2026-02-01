"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface AdminSearchContextType {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const AdminSearchContext = createContext<AdminSearchContextType | undefined>(undefined);

export const AdminSearchProvider = ({ children }: { children: ReactNode }) => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <AdminSearchContext.Provider value={{ searchTerm, setSearchTerm }}>
      {children}
    </AdminSearchContext.Provider>
  );
};

export const useAdminSearch = () => {
  const context = useContext(AdminSearchContext);
  if (context === undefined) {
    throw new Error('useAdminSearch must be used within an AdminSearchProvider');
  }
  return context;
};
