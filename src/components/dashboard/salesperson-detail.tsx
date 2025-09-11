
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { ClientStatus, Client } from "@/lib/types";
import { Handshake, CheckCircle, XCircle, MoreHorizontal, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import ClientFormDialog from "@/components/client-form-dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useAppContext } from "@/context/app-provider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface SalespersonDetailProps {
  name: string;
}

export function SalespersonDetail({ name: encodedName }: SalespersonDetailProps) {
  const name = decodeURIComponent(encodedName);
  const { salespeople, getClientsBySalesperson, updateClient, deleteClient, getNewClientsThisMonthBySalesperson } = useAppContext();
  const [statusFilter, setStatusFilter] = useState<ClientStatus | "Todos">("Todos");
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  const salesperson = salespeople.find((v) => v.name === name);
  const salespersonClients = getClientsBySalesperson(name);

  if (!salesperson) {
    return (
      <div className="flex flex-1 items-center justify-center p-4 md:p-8">
        <div className="text-center">
            <h2 className="text-2xl font-bold">Vendedor não encontrado</h2>
            <p className="text-muted-foreground">O vendedor que você está procurando pode ter sido removido.</p>
             <Button asChild className="mt-4">
                <Link href="/vendedores">Voltar para Vendedores</Link>
            </Button>
        </div>
      </div>
    );
  }

  const getStatusCounts = (clients: Client[]) => {
    return clients.reduce(
      (acc, client) => {
        acc[client.status] = (acc[client.status] || 0) + 1;
        return acc;
      },
      {} as Record<ClientStatus, number>
    );
  };

  const statusCounts = getStatusCounts(salespersonClients);
  const newClientsThisMonth = getNewClientsThisMonthBySalesperson(name);

  const stats = [
    {
      title: "Negociando",
      value: statusCounts["Negociando"] || 0,
      icon: <Handshake className="h-5 w-5 text-muted-foreground" />,
      change: `+${newClientsThisMonth.Negociando || 0} este mês`,
    },
    {
      title: "Fechado",
      value: statusCounts["Fechado"] || 0,
      icon: <CheckCircle className="h-5 w-5 text-muted-foreground" />,
      change: `+${newClientsThisMonth.Fechado || 0} este mês`,
    },
    {
      title: "Desistiu",
      value: statusCounts["Desistiu"] || 0,
      icon: <XCircle className="h-5 w-5 text-muted-foreground" />,
      change: `+${newClientsThisMonth.Desistiu || 0} este mês`,
    },
    {
      title: "Não respondeu",
      value: statusCounts["Não respondeu"] || 0,
      icon: <WhatsappIcon className="h-5 w-5 text-muted-foreground" />,
      change: `+${newClientsThisMonth["Não respondeu"] || 0} este mês`,
    },
  ];

  const getStatusVariant = (status: ClientStatus) => {
    switch (status) {
      case "Fechado":
        return "default";
      case "Negociando":
        return "secondary";
      case "Desistiu":
        return "destructive";
      case "Não respondeu":
        return "outline";
      default:
        return "outline";
    }
  };

  const handleStatusChange = async (client: Client, newStatus: ClientStatus) => {
    await updateClient({ ...client, status: newStatus });
  };

  const filteredClients = statusFilter === "Todos" 
    ? salespersonClients 
    : salespersonClients.filter(client => client.status === statusFilter);

  return (
    <>
      <div className="flex-1 p-4 md:p-8 space-y-4">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
              <Link href="/vendedores">
                  <ArrowLeft className="h-4 w-4" />
              </Link>
          </Button>
          <div className="flex items-center gap-3">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">{salesperson.name}</h2>
              <p className="text-muted-foreground">
                Performance de vendas individual.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-card/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                {stat.icon}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Clientes de {salesperson.name}</CardTitle>
            <CardDescription>
              Lista de clientes gerenciados por este vendedor.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={statusFilter} onValueChange={(value) => setStatusFilter(value as ClientStatus | "Todos")} className="mb-4">
                <TabsList>
                  <TabsTrigger value="Todos">Todos</TabsTrigger>                  
                  <TabsTrigger value="Negociando">Negociando</TabsTrigger>
                  <TabsTrigger value="Fechado">Fechado</TabsTrigger>
                  <TabsTrigger value="Desistiu">Desistiu</TabsTrigger>
                  <TabsTrigger value="Não respondeu">Não respondeu</TabsTrigger>
                </TabsList>
              </Tabs>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Cidade</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Situação</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClients.map((client) => (
                  <TableRow key={client.id}>
                    <TableCell className="font-medium">{client.name}</TableCell>
                    <TableCell>{client.city}</TableCell>
                    <TableCell>
                        {new Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        }).format(client.value)}
                      </TableCell>
                    <TableCell>
                      <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="p-0 h-auto">
                              <Badge
                                variant={getStatusVariant(client.status)}
                                className="capitalize cursor-pointer"
                              >
                                {client.status}
                              </Badge>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start">
                            <DropdownMenuLabel>Alterar Situação</DropdownMenuLabel>
                            <DropdownMenuRadioGroup
                              value={client.status}
                              onValueChange={(newStatus) =>
                                handleStatusChange(client, newStatus as ClientStatus)
                              }
                            >
                              <DropdownMenuRadioItem value="Negociando">Negociando</DropdownMenuRadioItem>
                              <DropdownMenuRadioItem value="Fechado">Fechado</DropdownMenuRadioItem>
                              <DropdownMenuRadioItem value="Desistiu">Desistiu</DropdownMenuRadioItem>
                              <DropdownMenuRadioItem value="Não respondeu">Não respondeu</DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                          </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Abrir menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Ações</DropdownMenuLabel>
                            <DropdownMenuItem onSelect={() => setEditingClient(client)}>
                              Editar
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <DropdownMenuItem className="text-destructive" onSelect={(e) => e.preventDefault()}>Excluir</DropdownMenuItem>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Essa ação não pode ser desfeita. Isso excluirá permanentemente o cliente.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => deleteClient(client.id)}>Excluir</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      
      {editingClient && (
        <ClientFormDialog
          open={!!editingClient}
          onOpenChange={(open) => {
            if (!open) {
              setEditingClient(null);
            }
          }}
          client={editingClient}
          onClientUpdated={updateClient}
        />
      )}
    </>
  );
}
