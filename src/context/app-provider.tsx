"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { monthlySales as initialMonthlySales } from '@/lib/data';
import type { Client, ClientStatus, MonthlySale, Salesperson, CompanyConfig } from '@/lib/types';
import { db, storage } from '@/lib/firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, Timestamp, query, where, getDocs, writeBatch } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useAuth } from './auth-provider';

interface AppContextType {
  clients: Client[];
  salespeople: Salesperson[];
  topSalespeople: Salesperson[];
  monthlySales: MonthlySale[];
  newClientsThisMonth: Record<ClientStatus, number>;
  companyConfig: CompanyConfig | null;
  loading: boolean;
  addClient: (client: Omit<Client, 'id' | 'date' | 'userId'> & { date?: Date }) => Promise<void>;
  updateClient: (updatedClient: Omit<Client, 'date'> & { date?: Date | Timestamp }) => Promise<void>;
  deleteClient: (clientId: string) => Promise<void>;
  addSalesperson: (salesperson: Omit<Salesperson, 'sales' | 'id' | 'userId' | 'avatar'>, avatarFile: File | null) => Promise<void>;
  updateCompanyLogo: (logoFile: File) => Promise<void>;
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
  const [companyConfig, setCompanyConfig] = useState<CompanyConfig | null>(null);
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
      setCompanyConfig(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    const userId = user.uid;

    const clientsQuery = query(collection(db, 'clients'), where('userId', '==', userId));
    const unsubscribeClients = onSnapshot(clientsQuery, (snapshot) => {
      const clientsData = snapshot.docs.map(toClient);
      setClients(clientsData);
      setLoading(false);
    });

    const salespeopleQuery = query(collection(db, 'salespeople'), where('userId', '==', userId));
    const unsubscribeSalespeople = onSnapshot(salespeopleQuery, (snapshot) => {
      const salespeopleData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Salesperson));
      setSalespeople(salespeopleData);
    });

    const companyConfigQuery = query(collection(db, 'companyConfig'), where('userId', '==', userId));
    const unsubscribeCompanyConfig = onSnapshot(companyConfigQuery, (snapshot) => {
        if (!snapshot.empty) {
            const configDoc = snapshot.docs[0];
            setCompanyConfig({ id: configDoc.id, ...configDoc.data() } as CompanyConfig);
        } else {
            // Create a default config if one doesn't exist
            const newConfig = { userId, companyName: 'Sua Empresa' };
            addDoc(collection(db, 'companyConfig'), newConfig);
        }
    });
    
    return () => {
      unsubscribeClients();
      unsubscribeSalespeople();
      unsubscribeCompanyConfig();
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
  

  const addClient = async (client: Omit<Client, 'id' | 'date' | 'userId'> & { date?: Date }) => {
    if (!user) return;
    const clientData = {
      ...client,
      date: Timestamp.fromDate(client.date || new Date()),
      userId: user.uid,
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

  const addSalesperson = async (salesperson: Omit<Salesperson, 'sales'| 'id' | 'userId' | 'avatar'>, avatarFile: File | null) => {
    if (!user) return;
    let avatarUrl = `https://i.pravatar.cc/150?u=${salesperson.name}`;

    if (avatarFile) {
        const storageRef = ref(storage, `avatars/${user.uid}/${avatarFile.name}-${Date.now()}`);
        const snapshot = await uploadBytes(storageRef, avatarFile);
        avatarUrl = await getDownloadURL(snapshot.ref);
    }
    
    await addDoc(collection(db, 'salespeople'), { 
        ...salesperson, 
        sales: 0, 
        userId: user.uid,
        avatar: avatarUrl
    });
  };

   const updateCompanyLogo = async (logoFile: File) => {
    if (!user || !companyConfig) return;
    
    const storageRef = ref(storage, `logos/${user.uid}/${logoFile.name}`);
    const snapshot = await uploadBytes(storageRef, logoFile);
    const logoUrl = await getDownloadURL(snapshot.ref);

    const docRef = doc(db, 'companyConfig', companyConfig.id);
    await updateDoc(docRef, { logoUrl });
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
    companyConfig,
    loading,
    addClient,
    updateClient,
    deleteClient,
    addSalesperson,
    updateCompanyLogo,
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
