
"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback, useMemo } from 'react';
import { monthlySales as initialMonthlySales } from '@/lib/data';
import type { Client, ClientStatus, MonthlySale, Salesperson, CompanyConfig, AppContextType } from '@/lib/types';
import { db, storage } from '@/lib/firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, Timestamp, query, where, getDocs } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useAuth } from './auth-provider';

const AppContext = createContext<AppContextType | undefined>(undefined);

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

    const clientQuery = query(collection(db, "clients"), where("userId", "==", userId));
    const salespeopleQuery = query(collection(db, "salespeople"), where("userId", "==", userId));
    const configQuery = query(collection(db, "companyConfig"), where("userId", "==", userId));
    
    let clientUnsub: () => void;
    let salespersonUnsub: () => void;
    let configUnsub: () => void;

    const fetchData = async () => {
      try {
        const initialClients = await getDocs(clientQuery);
        const initialSalespeople = await getDocs(salespeopleQuery);
        const initialConfig = await getDocs(configQuery);

        setClients(initialClients.docs.map(toClient));
        setSalespeople(initialSalespeople.docs.map(doc => ({ id: doc.id, ...doc.data() } as Salesperson)));
        setCompanyConfig(initialConfig.docs.length > 0 ? { id: initialConfig.docs[0].id, ...initialConfig.docs[0].data() } as CompanyConfig : null);
        
      } catch (error) {
        console.error("Error fetching initial data:", error);
      } finally {
        setLoading(false);

        clientUnsub = onSnapshot(clientQuery, 
          (snapshot) => { setClients(snapshot.docs.map(toClient)); }, 
          (error) => { console.error("Error with client snapshot:", error); }
        );

        salespersonUnsub = onSnapshot(salespeopleQuery, 
          (snapshot) => { setSalespeople(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Salesperson))); },
          (error) => { console.error("Error with salespeople snapshot:", error); }
        );

        configUnsub = onSnapshot(configQuery, 
          (snapshot) => { setCompanyConfig(snapshot.docs.length > 0 ? { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as CompanyConfig : null); },
          (error) => { console.error("Error with company config snapshot:", error); }
        );
      }
    }

    fetchData();

    return () => {
      clientUnsub?.();
      salespersonUnsub?.();
      configUnsub?.();
    };

  }, [user]);

  const addClient = useCallback(async (clientData: Omit<Client, 'id' | 'userId' | 'date'> & { date?: Date }) => {
    if (!user) throw new Error("Usuário não autenticado para adicionar cliente.");
    
    const fullClientData = {
      name: clientData.name || "",
      city: clientData.city || "",
      salesperson: clientData.salesperson || "",
      status: clientData.status || "Negociando",
      value: clientData.value || 0,
      date: Timestamp.fromDate(clientData.date || new Date()),
      userId: user.uid,
    };
    await addDoc(collection(db, 'clients'), fullClientData);
  }, [user]);

  const updateClient = useCallback(async (updatedClient: Client) => {
     if (!user) throw new Error("Usuário não autenticado para atualizar cliente.");
     const { id, ...clientData } = updatedClient;
     const docRef = doc(db, 'clients', id);
     
     const dateToUpdate = clientData.date instanceof Timestamp 
        ? clientData.date 
        : Timestamp.fromDate(clientData.date || new Date());
     
     await updateDoc(docRef, { ...clientData, date: dateToUpdate, userId: user.uid });
  }, [user]);

  const deleteClient = useCallback(async (clientId: string) => {
    if (!user) throw new Error("Usuário não autenticado para deletar cliente.");
    await deleteDoc(doc(db, 'clients', clientId));
  }, [user]);

  const addSalesperson = useCallback(async (salespersonData: Omit<Salesperson, 'id' | 'userId' | 'sales' | 'avatar'>) => {
    if (!user) throw new Error("Usuário não autenticado para adicionar vendedor.");
    
    const newSalespersonData = {
      name: salespersonData.name,
      whatsapp: salespersonData.whatsapp,
      sales: 0,
      userId: user.uid,
      avatar: ''
    };

    await addDoc(collection(db, 'salespeople'), newSalespersonData);
  }, [user]);
  
  const updateSalesperson = useCallback(async (salesperson: Pick<Salesperson, 'id' | 'name' | 'whatsapp'>) => {
    if (!user) throw new Error("Usuário não autenticado para atualizar vendedor.");
    const { id, ...salespersonData } = salesperson;
    const docRef = doc(db, 'salespeople', id);
    // Fetch existing data to ensure sales and avatar are not overwritten
    const existingData = salespeople.find(s => s.id === id);
    await updateDoc(docRef, { 
        ...existingData,
        ...salespersonData, 
        userId: user.uid 
    });
  }, [user, salespeople]);

  const deleteSalesperson = useCallback(async (salespersonId: string) => {
    if (!user) throw new Error("Usuário não autenticado para excluir vendedor.");
    await deleteDoc(doc(db, 'salespeople', salespersonId));
  }, [user]);

  const updateCompanyLogo = useCallback(async (logoFile: File) => {
    if (!user || !companyConfig) throw new Error("Usuário ou configuração da empresa não encontrados.");
    
    const storageRef = ref(storage, `logos/${user.uid}/${logoFile.name}`);
    const snapshot = await uploadBytes(storageRef, logoFile);
    const logoUrl = await getDownloadURL(snapshot.ref);

    const docRef = doc(db, 'companyConfig', companyConfig.id);
    await updateDoc(docRef, { logoUrl });
  }, [user, companyConfig]);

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
    updateSalesperson,
    deleteSalesperson,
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
    updateSalesperson,
    deleteSalesperson,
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
