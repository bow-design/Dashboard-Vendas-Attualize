
"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback, useMemo } from 'react';
import type { Client, ClientStatus, MonthlySale, Salesperson, CompanyConfig, AppContextType } from '@/lib/types';
import { db, auth } from '@/lib/firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, Timestamp, query, where, DocumentData, QuerySnapshot } from 'firebase/firestore';
import { useAuth } from './auth-provider';

const AppContext = createContext<AppContextType | undefined>(undefined);

const toClient = (doc: DocumentData): Client => {
  const data = doc.data();
  return {
    id: doc.id,
    ...data,
    date: (data.date as Timestamp).toDate(),
  } as Client;
};

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [clients, setClients] = useState<Client[]>([]);
  const [salespeople, setSalespeople] = useState<Salesperson[]>([]);
  const [companyConfig, setCompanyConfig] = useState<CompanyConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      setClients([]);
      setSalespeople([]);
      setCompanyConfig(null);
      return;
    }

    setLoading(true);
    const userId = user.uid;

    const clientQuery = query(collection(db, "clients"), where("userId", "==", userId));
    const salespeopleQuery = query(collection(db, "salespeople"), where("userId", "==", userId));
    const configQuery = query(collection(db, "companyConfig"), where("userId", "==", userId));

    let clientUnsub: (() => void) | null = null;
    let salespersonUnsub: (() => void) | null = null;
    let configUnsub: (() => void) | null = null;

    const setupListeners = async () => {
        try {
            const unsubscribes: (()=>void)[] = [];
            
            const clientPromise = new Promise<void>((resolve, reject) => {
                unsubscribes.push(onSnapshot(clientQuery, 
                    (snapshot) => { setClients(snapshot.docs.map(toClient)); resolve(); }, 
                    (error) => { console.error("Client listener error:", error); reject(error); }
                ));
            });

            const salespersonPromise = new Promise<void>((resolve, reject) => {
                unsubscribes.push(onSnapshot(salespeopleQuery, 
                    (snapshot) => { setSalespeople(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Salesperson))); resolve(); },
                    (error) => { console.error("Salespeople listener error:", error); reject(error); }
                ));
            });
            
            unsubscribes.push(onSnapshot(configQuery, (snapshot) => {
                setCompanyConfig(snapshot.docs.length > 0 ? { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as CompanyConfig : null);
            }, (error) => {
                console.error("Error with company config snapshot:", error);
            }));

            await Promise.all([clientPromise, salespersonPromise]);
            
            [clientUnsub, salespersonUnsub, configUnsub] = unsubscribes;

        } catch (error) {
            console.error("Failed to setup listeners:", error);
        } finally {
            setLoading(false);
        }
    }

    setupListeners();

    return () => {
      clientUnsub?.();
      salespersonUnsub?.();
      configUnsub?.();
    };

  }, [user]);

  const addClient = useCallback(async (clientData: Omit<Client, 'id' | 'userId' | 'date'> & { date?: Date }) => {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error("Usuário não autenticado para adicionar cliente.");
    
    const fullClientData = {
      name: clientData.name || "",
      city: clientData.city || "",
      salesperson: clientData.salesperson || "",
      status: clientData.status || "Negociando",
      value: clientData.value || 0,
      date: Timestamp.fromDate(clientData.date || new Date()),
      userId: currentUser.uid,
    };
    await addDoc(collection(db, 'clients'), fullClientData);
  }, []);

  const updateClient = useCallback(async (updatedClient: Client) => {
     const currentUser = auth.currentUser;
     if (!currentUser) throw new Error("Usuário não autenticado para atualizar cliente.");
     const { id, ...clientData } = updatedClient;
     const docRef = doc(db, 'clients', id);
     
     const dateToUpdate = clientData.date instanceof Timestamp 
        ? clientData.date 
        : Timestamp.fromDate(clientData.date || new Date());
     
     await updateDoc(docRef, { ...clientData, date: dateToUpdate, userId: currentUser.uid });
  }, []);

  const deleteClient = useCallback(async (clientId: string) => {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error("Usuário não autenticado para deletar cliente.");
    await deleteDoc(doc(db, 'clients', clientId));
  }, []);

  const addSalesperson = useCallback(async (salespersonData: Omit<Salesperson, 'id' | 'userId' | 'sales' | 'avatar'>) => {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error("Usuário não autenticado para adicionar vendedor.");
    
    const newSalespersonData = {
      name: salespersonData.name,
      whatsapp: salespersonData.whatsapp,
      sales: 0,
      userId: currentUser.uid,
      avatar: ''
    };

    await addDoc(collection(db, 'salespeople'), newSalespersonData);
  }, []);
  
  const updateSalesperson = useCallback(async (salesperson: Pick<Salesperson, 'id' | 'name' | 'whatsapp'>) => {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error("Usuário não autenticado para atualizar vendedor.");
    const { id, ...salespersonData } = salesperson;
    const docRef = doc(db, 'salespeople', id);
    const existingData = salespeople.find(s => s.id === id);
    await updateDoc(docRef, { 
        ...existingData,
        ...salespersonData, 
        userId: currentUser.uid 
    });
  }, [salespeople]);

  const deleteSalesperson = useCallback(async (salespersonId: string) => {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error("Usuário não autenticado para excluir vendedor.");
    await deleteDoc(doc(db, 'salespeople', salespersonId));
  }, []);

  const updateCompanyLogo = useCallback(async (logoFile: File) => {
    const currentUser = auth.currentUser;
    if (!currentUser || !companyConfig) throw new Error("Usuário ou configuração da empresa não encontrados.");
    
    const { ref, uploadBytes, getDownloadURL } = await import("firebase/storage");
    const { storage } = await import("@/lib/firebase");
    
    const storageRef = ref(storage, `logos/${currentUser.uid}/${logoFile.name}`);
    const snapshot = await uploadBytes(storageRef, logoFile);
    const logoUrl = await getDownloadURL(snapshot.ref);

    const docRef = doc(db, 'companyConfig', companyConfig.id);
    await updateDoc(docRef, { logoUrl });
  }, [companyConfig]);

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
    const { monthlySales: initialMonthlySales } = require('@/lib/data');
    const newMonthlySales: MonthlySale[] = JSON.parse(JSON.stringify(initialMonthlySales));
    
    clients.forEach(client => {
      if (client.status === 'Fechado') {
        const date = client.date; // Já é um objeto Date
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
      const date = client.date; // Já é um objeto Date
      if(date.getFullYear() === currentYear && date.getMonth() === currentMonth) {
        if(counts[client.status] !== undefined) {
          counts[client.status]++;
        }
      }
    });
    return counts;
  }, [clients]);

  const getClientsBySalesperson = useCallback((salespersonName: string) => {
    return clients.filter(c => c.salesperson === salespersonName).sort((a, b) => {
      return b.date.getTime() - a.date.getTime();
    });
  }, [clients]);

  const getNewClientsThisMonthBySalesperson = useCallback((salespersonName: string) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const counts: Record<ClientStatus, number> = { "Negociando": 0, "Fechado": 0, "Desistiu": 0, "Não respondeu": 0 };

    clients.forEach(client => {
      if (client.salesperson === salespersonName) {
        const date = client.date;
        if(date.getFullYear() === currentYear && date.getMonth() === currentMonth) {
          if(counts[client.status] !== undefined) {
            counts[client.status]++;
          }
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
