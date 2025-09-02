
"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback, useMemo } from 'react';
import type { Client, ClientStatus, MonthlySale, Salesperson, CompanyConfig, AppContextType } from '@/lib/types';
import { db, auth, storage } from '@/lib/firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, Timestamp, query, where } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useAuth } from './auth-provider';
import { monthlySales as initialMonthlySalesData } from '@/lib/data';

const AppContext = createContext<AppContextType | undefined>(undefined);

const toClient = (doc: FirebaseFirestore.DocumentSnapshot): Client => {
  const data = doc.data()!;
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

    const unsubs: (() => void)[] = [];

    const setupListeners = async () => {
        const clientPromise = new Promise<void>((resolve) => {
            const clientUnsub = onSnapshot(clientQuery, (snapshot) => {
                setClients(snapshot.docs.map(toClient));
                resolve();
            }, (error) => {
                console.error("Client listener error:", error);
                resolve(); 
            });
            unsubs.push(clientUnsub);
        });

        const salespersonPromise = new Promise<void>((resolve) => {
            const salespersonUnsub = onSnapshot(salespeopleQuery, (snapshot) => {
                setSalespeople(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Salesperson)));
                resolve();
            }, (error) => {
                console.error("Salespeople listener error:", error);
                resolve();
            });
            unsubs.push(salespersonUnsub);
        });
        
        const configPromise = new Promise<void>((resolve) => {
            const configUnsub = onSnapshot(configQuery, (snapshot) => {
                if (snapshot.docs.length > 0) {
                    setCompanyConfig({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as CompanyConfig);
                } else {
                    // Se não existir, cria uma configuração padrão para o novo usuário
                    const newConfig = { userId, companyName: "Sua Empresa", logoUrl: "" };
                    addDoc(collection(db, "companyConfig"), newConfig).then(docRef => {
                        setCompanyConfig({ id: docRef.id, ...newConfig });
                    });
                }
                resolve();
            }, (error) => {
                console.error("Error with company config snapshot:", error);
                resolve();
            });
            unsubs.push(configUnsub);
        });

        await Promise.all([clientPromise, salespersonPromise, configPromise]);
        setLoading(false);
    };

    setupListeners();

    return () => {
      unsubs.forEach(unsub => unsub());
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
  }, [auth, user]);

  const updateClient = useCallback(async (updatedClient: Client) => {
     const currentUser = auth.currentUser;
     if (!currentUser) throw new Error("Usuário não autenticado para atualizar cliente.");
     const { id, ...clientData } = updatedClient;
     const docRef = doc(db, 'clients', id);
     
     const dateToUpdate = clientData.date instanceof Timestamp 
        ? clientData.date 
        : Timestamp.fromDate(new Date(clientData.date));
     
     await updateDoc(docRef, { ...clientData, date: dateToUpdate, userId: currentUser.uid });
  }, [auth, user]);

  const deleteClient = useCallback(async (clientId: string) => {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error("Usuário não autenticado para deletar cliente.");
    await deleteDoc(doc(db, 'clients', clientId));
  }, [auth, user]);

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
  }, [auth, user]);
  
  const updateSalesperson = useCallback(async (salesperson: Pick<Salesperson, 'id' | 'name' | 'whatsapp'>) => {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error("Usuário não autenticado para atualizar vendedor.");
    
    const docRef = doc(db, 'salespeople', salesperson.id);
    await updateDoc(docRef, { 
        name: salesperson.name,
        whatsapp: salesperson.whatsapp,
        userId: currentUser.uid,
    });
  }, [auth, user]);

  const deleteSalesperson = useCallback(async (salespersonId: string) => {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error("Usuário não autenticado para excluir vendedor.");
    await deleteDoc(doc(db, 'salespeople', salespersonId));
  }, [auth, user]);

  const updateCompanyLogo = useCallback(async (logoFile: File) => {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error("Usuário não autenticado.");
    if (!companyConfig) {
        console.error("Configuração da empresa não encontrada para atualizar o logo.");
        return;
    }
    
    const storageRef = ref(storage, `logos/${currentUser.uid}/${logoFile.name}`);
    const snapshot = await uploadBytes(storageRef, logoFile);
    const logoUrl = await getDownloadURL(snapshot.ref);

    const docRef = doc(db, 'companyConfig', companyConfig.id);
    await updateDoc(docRef, { logoUrl });
  }, [companyConfig, auth, user]);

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
    const newMonthlySales: MonthlySale[] = JSON.parse(JSON.stringify(initialMonthlySalesData));
    
    clients.forEach(client => {
      if (client.status === 'Fechado') {
        const date = new Date(client.date);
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
      const date = new Date(client.date);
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
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  }, [clients]);

  const getNewClientsThisMonthBySalesperson = useCallback((salespersonName: string) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const counts: Record<ClientStatus, number> = { "Negociando": 0, "Fechado": 0, "Desistiu": 0, "Não respondeu": 0 };

    clients.forEach(client => {
      if (client.salesperson === salespersonName) {
        const date = new Date(client.date);
        if(date.getFullYear() === currentYear && date.getMonth() === currentMonth) {
          if(counts[client.status] !== undefined) {
            counts[client.status]++;
          }
        }
      }
    });
    return counts;
  }, [clients]);

  const value: AppContextType = useMemo(() => ({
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
