import type { Client, MonthlySale, Salesperson } from './types';

export const clients: Client[] = [
  { id: 1, name: 'Construtora Alfa', salesperson: 'João Silva', city: 'São Paulo', status: 'Fechado', value: 75000 },
  { id: 2, name: 'Arquiteto & Cia', salesperson: 'Maria Oliveira', city: 'Rio de Janeiro', status: 'Negociando', value: 120000 },
  { id: 3, name: 'Engenharia Beta', salesperson: 'Carlos Pereira', city: 'Belo Horizonte', status: 'Negociando', value: 250000 },
  { id: 4, name: 'Reforma Total', salesperson: 'Ana Costa', city: 'São Paulo', status: 'Desistiu', value: 50000 },
  { id: 5, name: 'Casa dos Sonhos', salesperson: 'Lucas Santos', city: 'Curitiba', status: 'Não respondeu', value: 95000 },
  { id: 6, name: 'Projeto Moderno', salesperson: 'João Silva', city: 'Porto Alegre', status: 'Fechado', value: 180000 },
  { id: 7, name: 'Studio Design', salesperson: 'Maria Oliveira', city: 'São Paulo', status: 'Negociando', value: 60000 },
  { id: 8, name: 'Construir Bem', salesperson: 'Carlos Pereira', city: 'Salvador', status: 'Fechado', value: 320000 },
];

export const topSalespeople: Salesperson[] = [
    { name: 'Carla Ferreira', avatar: '/avatars/01.png', sales: 0, whatsapp: '5511987654321' },
    { name: 'Julio Lima', avatar: '/avatars/02.png', sales: 0, whatsapp: '5521987654322' },
    { name: 'Gustavo Gomes', avatar: '/avatars/03.png', sales: 0, whatsapp: '5531987654323' },
    { name: 'Ana Costa', avatar: '/avatars/04.png', sales: 0, whatsapp: '5511987654324' },
    { name: 'Lucas Santos', avatar: '/avatars/05.png', sales: 0, whatsapp: '5541987654325' },
];

export const vendedores: Salesperson[] = [
    { name: 'João Silva', avatar: '/avatars/06.png', sales: 0, whatsapp: '5511999998888' },
    { name: 'Maria Oliveira', avatar: '/avatars/07.png', sales: 0, whatsapp: '5521988887777' },
    { name: 'Carlos Pereira', avatar: '/avatars/08.png', sales: 0, whatsapp: '5531988887777' },
    ...topSalespeople
].map(v => ({ ...v, name: v.name, sales: 0 })); // Reset sales, will be calculated from clients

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
