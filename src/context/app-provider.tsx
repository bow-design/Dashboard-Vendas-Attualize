"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { monthlySales as initialMonthlySales } from '@/lib/data';
import type { Client, ClientStatus, MonthlySale, Salesperson } from '@/lib/types';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, Timestamp, query, where, getDocs, writeBatch } from 'firebase/firestore';
import { useAuth } from './auth-provider';

interface AppContextType {
  clients: Client[];
  salespeople: Salesperson[];
  topSalespeople: Salesperson[];
  monthlySales: MonthlySale[];
  newClientsThisMonth: Record<ClientStatus, number>;
  loading: boolean;
  addClient: (client: Omit<Client, 'id' | 'date'> & { date?: Date }) => Promise<void>;
  updateClient: (updatedClient: Omit<Client, 'date'> & { date?: Date | Timestamp }) => Promise<void>;
  deleteClient: (clientId: string) => Promise<void>;
  addSalesperson: (salesperson: Omit<Salesperson, 'sales' | 'id'>) => Promise<void>;
  getClientsBySalesperson: (salespersonName: string) => Client[];
  getNewClientsThisMonthBySalesperson: (salespersonName: string) => Record<ClientStatus, number>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Helper to convert Firestore Timestamps to Dates
const toClient = (doc: any): Client => {
  const data = doc.data();
  return {
    id: doc.id,
    ...data,
    date: (data.date as Timestamp).toDate(),
  };
};

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [clients, setClients] = useState<Client[]>([]);
  const [salespeople, setSalespeople] = useState<Salesperson[]>([]);
  const [topSalespeople, setTopSalespeople] = useState<Salesperson[]>([]);
  const [monthlySales, setMonthlySales] = useState<MonthlySale[]>(initialMonthlySales);
  const [newClientsThisMonth, setNewClientsThisMonth] = useState<Record<ClientStatus, number>>({
    "Negociando": 0, "Fechado": 0, "Desistiu": 0, "Não respondeu": 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setClients([]);
      setSalespeople([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubscribeClients = onSnapshot(collection(db, 'clients'), (snapshot) => {
      const clientsData = snapshot.docs.map(toClient);
      setClients(clientsData);
      setLoading(false);
    });

    const unsubscribeSalespeople = onSnapshot(collection(db, 'salespeople'), (snapshot) => {
      const salespeopleData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Salesperson));
      setSalespeople(salespeopleData);
    });
    
    return () => {
      unsubscribeClients();
      unsubscribeSalespeople();
    };
  }, [user]);

  const calculateSalesData = useCallback((allClients: Client[], allSalespeople: Salesperson[]) => {
    // Calculate total sales per salesperson
    const salesMap = allSalespeople.reduce((acc, s) => {
        acc[s.name] = 0;
        return acc;
    }, {} as Record<string, number>);
    
    allClients.forEach(client => {
        if (client.status === 'Fechado' && salesMap.hasOwnProperty(client.salesperson)) {
            salesMap[client.salesperson] += client.value;
        }
    });

    const updatedSalespeople = allSalespeople.map(s => ({ ...s, sales: salesMap[s.name] || 0 }));
    setSalespeople(updatedSalespeople); // Update state for UI
    setTopSalespeople([...updatedSalespeople].sort((a, b) => b.sales - a.sales));

    // Calculate monthly sales for the chart
    const newMonthlySales = [...initialMonthlySales].map(m => ({...m, total: 0}));
    allClients.forEach(client => {
      if (client.status === 'Fechado') {
        const date = (client.date as any).toDate ? (client.date as Timestamp).toDate() : client.date as Date;
        const monthIndex = date.getMonth();
        newMonthlySales[monthIndex].total += client.value;
      }
    });
    setMonthlySales(newMonthlySales);

    // Calculate new clients this month for stats cards
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const counts: Record<ClientStatus, number> = { "Negociando": 0, "Fechado": 0, "Desistiu": 0, "Não respondeu": 0 };
    allClients.forEach(client => {
      const date = (client.date as any).toDate ? (client.date as Timestamp).toDate() : client.date as Date;
      if(date.getFullYear() === currentYear && date.getMonth() === currentMonth) {
        counts[client.status]++;
      }
    });
    setNewClientsThisMonth(counts);

  }, []);

  useEffect(() => {
    if (clients.length > 0 || salespeople.length > 0) {
      calculateSalesData(clients, salespeople);
    }
  }, [clients, salespeople, calculateSalesData]);
  

  const addClient = async (client: Omit<Client, 'id' | 'date'> & { date?: Date }) => {
    if (!user) return;
    const clientData = {
      ...client,
      date: Timestamp.fromDate(client.date || new Date()),
    };
    await addDoc(collection(db, 'clients'), clientData);
  };

  const updateClient = async (updatedClient: Omit<Client, 'date'> & { date?: Date | Timestamp }) => {
     if (!user) return;
     const { id, ...clientData } = updatedClient;
     const docRef = doc(db, 'clients', id);
     
     let dateToUpdate: Timestamp;
     if (clientData.date instanceof Timestamp) {
        dateToUpdate = clientData.date;
     } else {
        dateToUpdate = Timestamp.fromDate(clientData.date || new Date());
     }
     
     await updateDoc(docRef, { ...clientData, date: dateToUpdate });
  };

  const deleteClient = async (clientId: string) => {
    if (!user) return;
    await deleteDoc(doc(db, 'clients', clientId));
  };

  const addSalesperson = async (salesperson: Omit<Salesperson, 'sales'| 'id'>) => {
    if (!user) return;
    await addDoc(collection(db, 'salespeople'), { ...salesperson, sales: 0 });
  };

  const getClientsBySalesperson = (salespersonName: string) => {
    return clients.filter(c => c.salesperson === salespersonName).sort((a, b) => {
      const dateA = (a.date as any).toDate ? (a.date as Timestamp).toDate() : a.date as Date;
      const dateB = (b.date as any).toDate ? (b.date as Timestamp).toDate() : b.date as Date;
      return dateB.getTime() - dateA.getTime();
    });
  };

  const getNewClientsThisMonthBySalesperson = useCallback((salespersonName: string) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const counts: Record<ClientStatus, number> = { "Negociando": 0, "Fechado": 0, "Desistiu": 0, "Não respondeu": 0 };

    clients.forEach(client => {
      if (client.salesperson === salespersonName) {
        const date = (client.date as any).toDate ? (client.date as Timestamp).toDate() : client.date as Date;
        if(date.getFullYear() === currentYear && date.getMonth() === currentMonth) {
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
    loading,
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
