"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { vendedores } from "@/lib/data";
import type { Salesperson } from "@/lib/types";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import Link from "next/link";

export default function VendedoresPage() {
  const [salespeople, setSalespeople] = useState<Salesperson[]>(vendedores);
  const [newSalespersonName, setNewSalespersonName] = useState("");
  const [newSalespersonWhatsapp, setNewSalespersonWhatsapp] = useState("");

  const handleAddSalesperson = () => {
    if (newSalespersonName.trim() && newSalespersonWhatsapp.trim()) {
      const newSalesperson: Salesperson = {
        name: newSalespersonName,
        avatar: `https://i.pravatar.cc/40?u=${newSalespersonName}`,
        sales: 0,
        whatsapp: newSalespersonWhatsapp,
      };
      setSalespeople([...salespeople, newSalesperson]);
      setNewSalespersonName("");
      setNewSalespersonWhatsapp("");
    }
  };

  return (
    <div className="flex-1 p-4 md:p-8 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Adicionar Novo Vendedor</CardTitle>
          <CardDescription>
            Preencha os dados para cadastrar um novo vendedor.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome do Vendedor</Label>
            <Input
              id="name"
              placeholder="Ex: João Silva"
              value={newSalespersonName}
              onChange={(e) => setNewSalespersonName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="whatsapp">Número do WhatsApp</Label>
            <Input
              id="whatsapp"
              placeholder="Ex: 5511999998888"
              value={newSalespersonWhatsapp}
              onChange={(e) => setNewSalespersonWhatsapp(e.target.value)}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleAddSalesperson}>Adicionar Vendedor</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Vendedores Cadastrados</CardTitle>
          <CardDescription>
            Lista de todos os vendedores da sua equipe.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendedor</TableHead>
                <TableHead>WhatsApp</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {salespeople.map((vendedor) => (
                <TableRow key={vendedor.name}>
                  <TableCell className="font-medium">{vendedor.name}</TableCell>
                  <TableCell>{vendedor.whatsapp}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`https://wa.me/${vendedor.whatsapp}`} target="_blank">
                        <WhatsappIcon className="h-4 w-4 text-green-500" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
