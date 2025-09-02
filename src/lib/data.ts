import type { Client, MonthlySale, Salesperson } from './types';

export const clients: Client[] = [
  { name: 'Construtora Alfa', salesperson: 'João Silva', city: 'São Paulo', status: 'Fechado' },
  { name: 'Arquiteto & Cia', salesperson: 'Maria Oliveira', city: 'Rio de Janeiro', status: 'Negociando' },
  { name: 'Engenharia Beta', salesperson: 'Carlos Pereira', city: 'Belo Horizonte', status: 'Negociando' },
  { name: 'Reforma Total', salesperson: 'Ana Costa', city: 'São Paulo', status: 'Desistiu' },
  { name: 'Casa dos Sonhos', salesperson: 'Lucas Santos', city: 'Curitiba', status: 'Não respondeu' },
  { name: 'Projeto Moderno', salesperson: 'João Silva', city: 'Porto Alegre', status: 'Fechado' },
  { name: 'Studio Design', salesperson: 'Maria Oliveira', city: 'São Paulo', status: 'Negociando' },
  { name: 'Construir Bem', salesperson: 'Carlos Pereira', city: 'Salvador', status: 'Fechado' },
];

export const topSalespeople: Salesperson[] = [
  { name: 'Maria Oliveira', avatar: '/avatars/01.png', sales: 45231.89 },
  { name: 'João Silva', avatar: '/avatars/02.png', sales: 38765.43 },
  { name: 'Carlos Pereira', avatar: '/avatars/03.png', sales: 29876.12 },
  { name: 'Ana Costa', avatar: '/avatars/04.png', sales: 25432.90 },
  { name: 'Lucas Santos', avatar: '/avatars/05.png', sales: 18976.54 },
];

export const monthlySales: MonthlySale[] = [
  { month: 'Jan', total: 45000 },
  { month: 'Fev', total: 52000 },
  { month: 'Mar', total: 78000 },
  { month: 'Abr', total: 65000 },
  { month: 'Mai', total: 89000 },
  { month: 'Jun', total: 95000 },
  { month: 'Jul', total: 102000 },
  { month: 'Ago', total: 98000 },
  { month: 'Set', total: 110000 },
  { month: 'Out', total: 125000 },
  { month: 'Nov', total: 140000 },
  { month: 'Dez', total: 165000 },
];
