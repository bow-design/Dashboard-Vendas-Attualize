import type { Client, MonthlySale, Salesperson } from './types';

export const clients: Client[] = [
  { id: 1, name: 'Construtora Alfa', salesperson: 'João Silva', city: 'São Paulo', status: 'Fechado', value: 75000, date: new Date(2024, 0, 15) },
  { id: 2, name: 'Arquiteto & Cia', salesperson: 'Maria Oliveira', city: 'Rio de Janeiro', status: 'Negociando', value: 120000, date: new Date(2024, 1, 20) },
  { id: 3, name: 'Engenharia Beta', salesperson: 'Carlos Pereira', city: 'Belo Horizonte', status: 'Negociando', value: 250000, date: new Date(2024, 2, 5) },
  { id: 4, name: 'Reforma Total', salesperson: 'Ana Costa', city: 'São Paulo', status: 'Desistiu', value: 50000, date: new Date(2024, 2, 12) },
  { id: 5, name: 'Casa dos Sonhos', salesperson: 'Lucas Santos', city: 'Curitiba', status: 'Não respondeu', value: 95000, date: new Date(2024, 3, 25) },
  { id: 6, name: 'Projeto Moderno', salesperson: 'João Silva', city: 'Porto Alegre', status: 'Fechado', value: 180000, date: new Date(2024, 4, 10) },
  { id: 7, name: 'Studio Design', salesperson: 'Maria Oliveira', city: 'São Paulo', status: 'Negociando', value: 60000, date: new Date(2024, 5, 8) },
  { id: 8, name: 'Construir Bem', salesperson: 'Carlos Pereira', city: 'Salvador', status: 'Fechado', value: 320000, date: new Date(2024, 6, 18) },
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
    { month: 'jan', total: 0 },
    { month: 'fev', total: 0 },
    { month: 'mar', total: 0 },
    { month: 'abr', total: 0 },
    { month: 'mai', total: 0 },
    { month: 'jun', total: 0 },
    { month: 'jul', total: 0 },
    { month: 'ago', total: 0 },
    { month: 'set', total: 0 },
    { month: 'out', total: 0 },
    { month: 'nov', total: 0 },
    { month: 'dez', total: 0 },
  ];
