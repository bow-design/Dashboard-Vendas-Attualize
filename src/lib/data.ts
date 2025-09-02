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
    { name: 'Carla Ferreira', avatar: '/avatars/01.png', sales: 2646302 },
    { name: 'Julio Lima', avatar: '/avatars/02.png', sales: 1955537 },
    { name: 'Gustavo Gomes', avatar: '/avatars/03.png', sales: 1303719 },
    { name: 'Ana Costa', avatar: '/avatars/04.png', sales: 950123 },
    { name: 'Lucas Santos', avatar: '/avatars/05.png', sales: 850432 },
];

export const monthlySales: MonthlySale[] = [
    { month: 'jan', total: 800000 },
    { month: 'fev', total: 950000 },
    { month: 'mar', total: 1100000 },
    { month: 'abr', total: 1200000 },
    { month: 'mai', total: 1000000 },
    { month: 'jun', total: 1300000 },
    { month: 'jul', total: 1400000 },
    { month: 'ago', total: 1800000 },
    { month: 'set', total: 1600000 },
    { month: 'out', total: 1100000 },
    { month: 'nov', total: 1900000 },
    { month: 'dez', total: 1500000 },
  ];
  
