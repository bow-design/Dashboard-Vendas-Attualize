import type { User } from 'firebase/auth';

export type ClientStatus = "Negociando" | "Fechado" | "Desistiu" | "Não respondeu";

export interface Client {
  id: number;
  name: string;
  salesperson: string;
  city: string;
  status: ClientStatus;
  value: number;
  date: Date;
}

export interface Salesperson {
  name: string;
  avatar: string;
  sales: number;
  whatsapp: string;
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
}
