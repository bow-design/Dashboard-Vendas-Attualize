
"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import type { Client, ClientStatus } from "@/lib/types";
import { MoreHorizontal, PlusCircle, Search } from "lucide-react";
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
import { Skeleton } from "@/components/ui/skeleton";


export default function ClientesPage() {
  const { clients, salespeople, addClient, updateClient, deleteClient, loading } = useAppContext();
  const [statusFilter, setStatusFilter] = useState<ClientStatus | "Todos">("Todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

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

  const getSalespersonWhatsapp = (name: string) => {
    const salesperson = salespeople.find((v) => v.name === name);
    return salesperson ? salesperson.whatsapp : "";
  };

  const filteredClients = clients.filter(client => {
    const statusMatch = statusFilter === "Todos" || client.status === statusFilter;
    const searchMatch = searchTerm === "" || client.name.toLowerCase().includes(searchTerm.toLowerCase());
    return statusMatch && searchMatch;
  });

  const handleStatusChange = async (client: Client, newStatus: ClientStatus) => {
    await updateClient({ ...client, status: newStatus });
  };

  const renderSkeleton = () => (
    [...Array(5)].map((_, i) => (
      <TableRow key={i}>
        <TableCell><Skeleton className="h-4 w-32" /></TableCell>
        <TableCell><Skeleton className="h-4 w-24" /></TableCell>
        <TableCell><Skeleton className="h-4 w-20" /></TableCell>
        <TableCell><Skeleton className="h-4 w-20" /></TableCell>
        <TableCell><Skeleton className="h-4 w-24" /></TableCell>
        <TableCell className="text-right"><Skeleton className="h-8 w-8 ml-auto" /></TableCell>
      </TableRow>
    ))
  )

  return (
    <>
      <div className="flex-1 p-4 md:p-8 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Clientes</h2>
            <p className="text-muted-foreground">
              Gerencie todos os seus clientes.
            </p>
          </div>
          <Button onClick={() => setIsAddClientOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Adicionar Cliente
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Todos os Clientes</CardTitle>
            <CardDescription>
              Lista completa de clientes da sua empresa.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row items-center justify-between mb-4 gap-4">
                <Tabs value={statusFilter} onValueChange={(value) => setStatusFilter(value as ClientStatus | "Todos")}>
                  <TabsList>
                    <TabsTrigger value="Todos">Todos</TabsTrigger>
                    <TabsTrigger value="Negociando">Negociando</TabsTrigger>
                    <TabsTrigger value="Fechado">Fechado</TabsTrigger>
                    <TabsTrigger value="Desistiu">Desistiu</TabsTrigger>
                    <TabsTrigger value="Não respondeu">Não respondeu</TabsTrigger>
                  </TabsList>
                </Tabs>
                <div className="relative w-full sm:max-w-xs">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Pesquisar cliente..."
                        className="pl-8 sm:w-full"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Vendedor</TableHead>
                  <TableHead>Cidade</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Situação</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? renderSkeleton() : filteredClients.map((client) => {
                  const whatsapp = getSalespersonWhatsapp(client.salesperson);
                  return (
                    <TableRow key={client.id}>
                      <TableCell className="font-medium">{client.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {client.salesperson}
                          {whatsapp && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7"
                              asChild
                            >
                              <a
                                href={`https://wa.me/${whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <WhatsappIcon className="h-4 w-4 text-green-500" />
                              </a>
                            </Button>
                          )}
                        </div>
                      </TableCell>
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
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <ClientFormDialog
        open={isAddClientOpen}
        onOpenChange={setIsAddClientOpen}
        onClientAdded={addClient}
      />
      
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
