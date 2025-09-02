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
