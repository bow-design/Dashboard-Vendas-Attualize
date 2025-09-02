"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { clients as initialClients, vendedores as initialVendedores, monthlySales as initialMonthlySales } from '@/lib/data';
import type { Client, ClientStatus, MonthlySale, Salesperson } from '@/lib/types';

interface AppContextType {
  clients: Client[];
  salespeople: Salesperson[];
  topSalespeople: Salesperson[];
  monthlySales: MonthlySale[];
  newClientsThisMonth: Record<ClientStatus, number>;
  addClient: (client: Omit<Client, 'id'>) => void;
  updateClient: (updatedClient: Client) => void;
  deleteClient: (clientId: number) => void;
  addSalesperson: (salesperson: Omit<Salesperson, 'sales'>) => void;
  getClientsBySalesperson: (salespersonName: string) => Client[];
  getNewClientsThisMonthBySalesperson: (salespersonName: string) => Record<ClientStatus, number>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [salespeople, setSalespeople] = useState<Salesperson[]>(initialVendedores);
  const [topSalespeople, setTopSalespeople] = useState<Salesperson[]>([]);
  const [monthlySales, setMonthlySales] = useState<MonthlySale[]>(initialMonthlySales);
  const [newClientsThisMonth, setNewClientsThisMonth] = useState<Record<ClientStatus, number>>({
    "Negociando": 0,
    "Fechado": 0,
    "Desistiu": 0,
    "Não respondeu": 0
  });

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

  const calculateMonthlySales = (allClients: Client[]) => {
    const newMonthlySales = [...initialMonthlySales].map(m => ({...m, total: 0}));
    allClients.forEach(client => {
      if (client.status === 'Fechado') {
        const monthIndex = client.date.getMonth();
        newMonthlySales[monthIndex].total += client.value;
      }
    });
    return newMonthlySales;
  }

  const calculateNewClientsThisMonth = (allClients: Client[]) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const counts: Record<ClientStatus, number> = {
      "Negociando": 0,
      "Fechado": 0,
      "Desistiu": 0,
      "Não respondeu": 0,
    };

    allClients.forEach(client => {
      const clientMonth = client.date.getMonth();
      const clientYear = client.date.getFullYear();
      if(clientYear === currentYear && clientMonth === currentMonth) {
        counts[client.status]++;
      }
    });
    return counts;
  }
  
  useEffect(() => {
    const updatedSalespeople = calculateSales(clients, salespeople);
    setSalespeople(updatedSalespeople);
    
    const sorted = [...updatedSalespeople].sort((a, b) => b.sales - a.sales);
    setTopSalespeople(sorted);

    const newMonthlySales = calculateMonthlySales(clients);
    setMonthlySales(newMonthlySales);

    const newClientsCounts = calculateNewClientsThisMonth(clients);
    setNewClientsThisMonth(newClientsCounts);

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

  const getNewClientsThisMonthBySalesperson = useCallback((salespersonName: string) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const counts: Record<ClientStatus, number> = {
      "Negociando": 0,
      "Fechado": 0,
      "Desistiu": 0,
      "Não respondeu": 0,
    };

    clients.forEach(client => {
      if (client.salesperson === salespersonName) {
        const clientMonth = client.date.getMonth();
        const clientYear = client.date.getFullYear();
        if(clientYear === currentYear && clientMonth === currentMonth) {
          counts[client.status]++;
        }
      }
    });
    return counts;
  }, [clients]);

  const value = {
    clients,
    salespeople,
    topSalespeople,
    monthlySales,
    newClientsThisMonth,
    addClient,
    updateClient,
    deleteClient,
    addSalesperson,
    getClientsBySalesperson,
    getNewClientsThisMonthBySalesperson,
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
