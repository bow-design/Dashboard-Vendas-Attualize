"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { clients as initialClients, vendedores as initialVendedores } from '@/lib/data';
import type { Client, Salesperson } from '@/lib/types';

interface AppContextType {
  clients: Client[];
  salespeople: Salesperson[];
  topSalespeople: Salesperson[];
  addClient: (client: Omit<Client, 'id'>) => void;
  updateClient: (updatedClient: Client) => void;
  deleteClient: (clientId: number) => void;
  addSalesperson: (salesperson: Omit<Salesperson, 'sales'>) => void;
  getClientsBySalesperson: (salespersonName: string) => Client[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [salespeople, setSalespeople] = useState<Salesperson[]>(initialVendedores);
  const [topSalespeople, setTopSalespeople] = useState<Salesperson[]>([]);

  const calculateSales = (allClients: Client[], allSalespeople: Salesperson[]) => {
      const salesMap = allSalespeople.reduce((acc, s) => {
          acc[s.name] = 0;
          return acc;
      }, {} as Record<string, number>);
      
      allClients.forEach(client => {
          if (client.status === 'Fechado' && salesMap.hasOwnProperty(client.salesperson)) {
              salesMap[client.salesperson] += client.value;
          }
      });
      
      const updatedSalespeople = allSalespeople.map(s => ({
          ...s,
          sales: salesMap[s.name] || 0,
      }));

      return updatedSalespeople;
  }
  
  useEffect(() => {
    const updatedSalespeople = calculateSales(clients, salespeople);
    setSalespeople(updatedSalespeople);
    
    const sorted = [...updatedSalespeople].sort((a, b) => b.sales - a.sales);
    setTopSalespeople(sorted);
  }, [clients]);
  

  const addClient = (client: Omit<Client, 'id'>) => {
    setClients(prevClients => [...prevClients, { ...client, id: Date.now() }]);
  };

  const updateClient = (updatedClient: Client) => {
    setClients(prevClients => prevClients.map(c => c.id === updatedClient.id ? updatedClient : c));
  };

  const deleteClient = (clientId: number) => {
    setClients(prevClients => prevClients.filter(c => c.id !== clientId));
  };

  const addSalesperson = (salesperson: Omit<Salesperson, 'sales'>) => {
    setSalespeople(prev => [...prev, {...salesperson, sales: 0}]);
  };

  const getClientsBySalesperson = (salespersonName: string) => {
    return clients.filter(c => c.salesperson === salespersonName).sort((a, b) => b.id - a.id);
  };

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
