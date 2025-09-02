import type { Client, MonthlySale, Salesperson } from './types';

export const clients: Client[] = [
  { id: 1, name: 'Construtora Alfa', salesperson: 'João Silva', city: 'São Paulo', status: 'Fechado' },
  { id: 2, name: 'Arquiteto & Cia', salesperson: 'Maria Oliveira', city: 'Rio de Janeiro', status: 'Negociando' },
  { id: 3, name: 'Engenharia Beta', salesperson: 'Carlos Pereira', city: 'Belo Horizonte', status: 'Negociando' },
  { id: 4, name: 'Reforma Total', salesperson: 'Ana Costa', city: 'São Paulo', status: 'Desistiu' },
  { id: 5, name: 'Casa dos Sonhos', salesperson: 'Lucas Santos', city: 'Curitiba', status: 'Não respondeu' },
  { id: 6, name: 'Projeto Moderno', salesperson: 'João Silva', city: 'Porto Alegre', status: 'Fechado' },
  { id: 7, name: 'Studio Design', salesperson: 'Maria Oliveira', city: 'São Paulo', status: 'Negociando' },
  { id: 8, name: 'Construir Bem', salesperson: 'Carlos Pereira', city: 'Salvador', status: 'Fechado' },
];

export const topSalespeople: Salesperson[] = [
    { name: 'Carla Ferreira', avatar: '/avatars/01.png', sales: 2646302, whatsapp: '5511987654321' },
    { name: 'Julio Lima', avatar: '/avatars/02.png', sales: 1955537, whatsapp: '5521987654322' },
    { name: 'Gustavo Gomes', avatar: '/avatars/03.png', sales: 1303719, whatsapp: '5531987654323' },
    { name: 'Ana Costa', avatar: '/avatars/04.png', sales: 950123, whatsapp: '5511987654324' },
    { name: 'Lucas Santos', avatar: '/avatars/05.png', sales: 850432, whatsapp: '5541987654325' },
];

export const vendedores: Salesperson[] = [
    { name: 'João Silva', avatar: '/avatars/06.png', sales: 1500000, whatsapp: '5511999998888' },
    { name: 'Maria Oliveira', avatar: '/avatars/07.png', sales: 1200000, whatsapp: '5521988887777' },
    ...topSalespeople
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
