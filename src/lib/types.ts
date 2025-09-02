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
  avatar: string;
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
