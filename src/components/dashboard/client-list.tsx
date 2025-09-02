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
import { clients } from "@/lib/data";
import type { ClientStatus } from "@/lib/types";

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
            {clients.map((client, index) => (
              <TableRow key={index} className="border-border/50">
                <TableCell className="font-medium">{client.name}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {client.salesperson}
                    <Button variant="ghost" size="icon" className="h-7 w-7">
                      <WhatsappIcon className="h-4 w-4 text-green-500" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>{client.city}</TableCell>
                <TableCell className="text-right">
                  <Badge variant={getStatusVariant(client.status)} className="capitalize">
                    {client.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
