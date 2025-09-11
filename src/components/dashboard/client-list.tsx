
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
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import type { Client, ClientStatus } from "@/lib/types";
import { MoreHorizontal } from "lucide-react";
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
import ClientFormDialog from "../client-form-dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "../ui/alert-dialog";
import { useAppContext } from "@/context/app-provider";
import { Timestamp } from "firebase/firestore";

export function ClientList() {
  const { clients, salespeople, updateClient, deleteClient } = useAppContext();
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
    const salesperson = salespeople.find(v => v.name === name);
    return salesperson ? salesperson.whatsapp : '';
  }

  const handleStatusChange = async (client: Client, newStatus: ClientStatus) => {
    await updateClient({ ...client, status: newStatus });
  };
  
  // Sort clients by date descending to show newest first, and take top 5
  const recentClients = [...clients].sort((a, b) => {
    const dateA = (a.date as Timestamp).toDate().getTime();
    const dateB = (b.date as Timestamp).toDate().getTime();
    return dateB - dateA;
  }).slice(0, 5);


  return (
    <>
      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle>Clientes Recentes</CardTitle>
          <CardDescription>
            Uma lista dos seus 5 clientes mais recentes.
          </CardDescription>
        </CardHeader>
        <CardContent>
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
              {recentClients.map((client) => {
                const whatsapp = getSalespersonWhatsapp(client.salesperson);
                return (
                  <TableRow key={client.id} className="border-border/50">
                    <TableCell className="font-medium">{client.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {client.salesperson}
                        {whatsapp && (
                          <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
                            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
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
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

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
