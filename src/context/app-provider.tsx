"use client";

import { createContext, useContext, useState, ReactNode } from 'react';
import { clients as initialClients, vendedores as initialVendedores, topSalespeople as initialTopSalespeople } from '@/lib/data';
import type { Client, Salesperson } from '@/lib/types';

interface AppContextType {
  clients: Client[];
  salespeople: Salesperson[];
  topSalespeople: Salesperson[];
  addClient: (client: Omit<Client, 'id'>) => void;
  updateClient: (updatedClient: Client) => void;
  deleteClient: (clientId: number) => void;
  addSalesperson: (salesperson: Salesperson) => void;
  getClientsBySalesperson: (salespersonName: string) => Client[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [salespeople, setSalespeople] = useState<Salesperson[]>(initialVendedores);
  const [topSalespeople, setTopSalespeople] = useState<Salesperson[]>(initialTopSalespeople);

  const addClient = (client: Omit<Client, 'id'>) => {
    setClients(prevClients => [...prevClients, { ...client, id: Date.now() }]);
  };

  const updateClient = (updatedClient: Client) => {
    setClients(prevClients => prevClients.map(c => c.id === updatedClient.id ? updatedClient : c));
  };

  const deleteClient = (clientId: number) => {
    setClients(prevClients => prevClients.filter(c => c.id !== clientId));
  };

  const addSalesperson = (salesperson: Salesperson) => {
    setSalespeople(prev => [...prev, salesperson]);
    // NOTE: In a real scenario, top salespeople would be calculated.
    // For this prototype, we'll just add them to the general list.
  };

  const getClientsBySalesperson = (salespersonName: string) => {
    return clients.filter(c => c.salesperson === salespersonName);
  };

  // Here you could add logic to recalculate top salespeople based on client data
  // For now, it remains static as per the project's current scope.

  const value = {
    clients,
    salespeople,
    topSalespeople,
    addClient,
    updateClient,
    deleteClient,
    addSalesperson,
    getClientsBySalesperson,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
