import type { User } from 'firebase/auth';
import type { Timestamp } from 'firebase/firestore';

export type ClientStatus = "Negociando" | "Fechado" | "Desistiu" | "Não respondeu";

export interface Client {
  id: string;
  name: string;
  salesperson: string;
  city: string;
  status: ClientStatus;
  value: number;
  date: Date | Timestamp;
  userId: string;
}

export interface Salesperson {
  id: string;
  name: string;
  avatar?: string;
  sales: number;
  whatsapp: string;
  userId: string;
}

export interface CompanyConfig {
    id: string;
    logoUrl?: string;
    companyName?: string;
    userId: string;
}

export interface MonthlySale {
  month: string;
  total: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  signup: (credentials: LoginCredentials) => Promise<void>;
}

export interface AppContextType {
  clients: Client[];
  salespeople: Salesperson[];
  topSalespeople: Salesperson[];
  monthlySales: MonthlySale[];
  newClientsThisMonth: Record<ClientStatus, number>;
  companyConfig: CompanyConfig | null;
  loading: boolean;
  addClient: (client: Omit<Client, 'id' | 'date' | 'userId'> & { date?: Date }) => Promise<void>;
  updateClient: (updatedClient: Omit<Client, 'date' | 'userId'> & { date?: Date | Timestamp }) => Promise<void>;
  deleteClient: (clientId: string) => Promise<void>;
  addSalesperson: (salesperson: Omit<Salesperson, 'sales' | 'id' | 'userId' | 'avatar'>) => Promise<void>;
  updateSalesperson: (salesperson: Pick<Salesperson, 'id' | 'name' | 'whatsapp'>) => Promise<void>;
  deleteSalesperson: (salespersonId: string) => Promise<void>;
  updateCompanyLogo: (logoFile: File) => Promise<void>;
  getClientsBySalesperson: (salespersonName: string) => Client[];
  getNewClientsThisMonthBySalesperson: (salespersonName: string) => Record<ClientStatus, number>;
}
