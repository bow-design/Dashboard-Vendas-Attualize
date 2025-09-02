"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback, useMemo } from 'react';
import { monthlySales as initialMonthlySales } from '@/lib/data';
import type { Client, ClientStatus, MonthlySale, Salesperson, CompanyConfig } from '@/lib/types';
import { db, storage } from '@/lib/firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, Timestamp, query, where } from 'firebase/firestore';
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
  addSalesperson: (salesperson: Omit<Salesperson, 'sales' | 'id' | 'userId' | 'avatar'>) => Promise<void>;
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
    }, () => setLoading(false));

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
            setCompanyConfig(null);
        }
    });
    
    return () => {
      unsubscribeClients();
      unsubscribeSalespeople();
      unsubscribeCompanyConfig();
    };
  }, [user]);

  const salespeopleWithSales = useMemo(() => {
    const salesMap = salespeople.reduce((acc, s) => {
      acc[s.name] = 0;
      return acc;
    }, {} as Record<string, number>);

    clients.forEach(client => {
      if (client.status === 'Fechado' && salesMap.hasOwnProperty(client.salesperson)) {
        salesMap[client.salesperson] += client.value;
      }
    });
    
    return salespeople.map(s => ({ ...s, sales: salesMap[s.name] || 0 }));
  }, [clients, salespeople]);

  const topSalespeople = useMemo(() => {
    return [...salespeopleWithSales].sort((a, b) => b.sales - a.sales);
  }, [salespeopleWithSales]);
  
  const monthlySales = useMemo(() => {
    const newMonthlySales = initialMonthlySales.map(m => ({ ...m, total: 0 }));
    clients.forEach(client => {
      if (client.status === 'Fechado') {
        const date = client.date instanceof Timestamp ? client.date.toDate() : client.date;
        const monthIndex = date.getMonth();
        if(newMonthlySales[monthIndex]) {
          newMonthlySales[monthIndex].total += client.value;
        }
      }
    });
    return newMonthlySales;
  }, [clients]);

  const newClientsThisMonth = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const counts: Record<ClientStatus, number> = { "Negociando": 0, "Fechado": 0, "Desistiu": 0, "Não respondeu": 0 };
    clients.forEach(client => {
      const date = client.date instanceof Timestamp ? client.date.toDate() : client.date;
      if(date.getFullYear() === currentYear && date.getMonth() === currentMonth) {
        counts[client.status]++;
      }
    });
    return counts;
  }, [clients]);

  const addClient = useCallback(async (client: Omit<Client, 'id' | 'date' | 'userId'> & { date?: Date }) => {
    if (!user) throw new Error("Usuário não autenticado para adicionar cliente.");
    const clientData = {
      ...client,
      date: Timestamp.fromDate(client.date || new Date()),
      userId: user.uid,
    };
    await addDoc(collection(db, 'clients'), clientData);
  }, [user]);

  const updateClient = useCallback(async (updatedClient: Omit<Client, 'date'> & { date?: Date | Timestamp }) => {
     if (!user) throw new Error("Usuário não autenticado para atualizar cliente.");
     const { id, ...clientData } = updatedClient;
     const docRef = doc(db, 'clients', id);
     
     let dateToUpdate: Timestamp;
     if (clientData.date instanceof Timestamp) {
        dateToUpdate = clientData.date;
     } else {
        dateToUpdate = Timestamp.fromDate(clientData.date || new Date());
     }
     
     await updateDoc(docRef, { ...clientData, date: dateToUpdate, userId: user.uid });
  }, [user]);

  const deleteClient = useCallback(async (clientId: string) => {
    if (!user) throw new Error("Usuário não autenticado para deletar cliente.");
    await deleteDoc(doc(db, 'clients', clientId));
  }, [user]);

  const addSalesperson = useCallback(async (salesperson: Omit<Salesperson, 'sales'| 'id' | 'userId' | 'avatar'>) => {
    if (!user) {
      throw new Error("Usuário não autenticado para adicionar vendedor.");
    }
    
    const newSalespersonData = {
      name: salesperson.name,
      whatsapp: salesperson.whatsapp,
      sales: 0,
      userId: user.uid,
      avatar: `https://i.pravatar.cc/150?u=${salesperson.name.replace(/\s/g, '')}`
    };

    await addDoc(collection(db, 'salespeople'), newSalespersonData);
  }, [user]);

  const updateCompanyLogo = useCallback(async (logoFile: File) => {
    if (!user || !companyConfig) throw new Error("Usuário ou configuração da empresa não encontrados.");
    
    const storageRef = ref(storage, `logos/${user.uid}/${logoFile.name}`);
    const snapshot = await uploadBytes(storageRef, logoFile);
    const logoUrl = await getDownloadURL(snapshot.ref);

    const docRef = doc(db, 'companyConfig', companyConfig.id);
    await updateDoc(docRef, { logoUrl });
  }, [user, companyConfig]);


  const getClientsBySalesperson = useCallback((salespersonName: string) => {
    return clients.filter(c => c.salesperson === salespersonName).sort((a, b) => {
      const dateA = a.date instanceof Timestamp ? a.date.toDate() : a.date;
      const dateB = b.date instanceof Timestamp ? b.date.toDate() : b.date;
      return dateB.getTime() - dateA.getTime();
    });
  }, [clients]);

  const getNewClientsThisMonthBySalesperson = useCallback((salespersonName: string) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const counts: Record<ClientStatus, number> = { "Negociando": 0, "Fechado": 0, "Desistiu": 0, "Não respondeu": 0 };

    clients.forEach(client => {
      if (client.salesperson === salespersonName) {
        const date = client.date instanceof Timestamp ? client.date.toDate() : client.date;
        if(date.getFullYear() === currentYear && date.getMonth() === currentMonth) {
          counts[client.status]++;
        }
      }
    });
    return counts;
  }, [clients]);

  const value = useMemo(() => ({
    clients,
    salespeople: salespeopleWithSales,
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
  }), [
    clients,
    salespeopleWithSales,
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
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
