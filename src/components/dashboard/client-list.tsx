"use client";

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
import { clients, vendedores } from "@/lib/data";
import type { ClientStatus } from "@/lib/types";
import Link from "next/link";

export function ClientList() {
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
    const salesperson = vendedores.find(v => v.name === name);
    return salesperson ? salesperson.whatsapp : '';
  }

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle>Clientes</CardTitle>
        <CardDescription>
          Uma lista dos seus clientes recentes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cliente</TableHead>
              <TableHead>Vendedor</TableHead>
              <TableHead>Cidade</TableHead>
              <TableHead className="text-right">Situação</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {clients.map((client, index) => {
              const whatsapp = getSalespersonWhatsapp(client.salesperson);
              return (
                <TableRow key={index} className="border-border/50">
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
                  <TableCell className="text-right">
                    <Badge variant={getStatusVariant(client.status)} className="capitalize">
                      {client.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
