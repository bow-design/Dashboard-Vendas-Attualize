"use client";

import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { vendedores } from "@/lib/data";
import type { Salesperson } from "@/lib/types";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import Link from "next/link";
import { PlusCircle } from "lucide-react";

export default function VendedoresPage() {
  const [salespeople, setSalespeople] = useState<Salesperson[]>(vendedores);
  const [newSalespersonName, setNewSalespersonName] = useState("");
  const [newSalespersonWhatsapp, setNewSalespersonWhatsapp] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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
      setIsDialogOpen(false); // Close the dialog
    }
  };

  return (
    <div className="flex-1 p-4 md:p-8 space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Vendedores</h2>
          <p className="text-muted-foreground">
            Gerencie sua equipe de vendas.
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Adicionar Vendedor
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Adicionar Novo Vendedor</DialogTitle>
              <DialogDescription>
                Preencha os dados para cadastrar um novo vendedor.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Nome
                </Label>
                <Input
                  id="name"
                  placeholder="Ex: João Silva"
                  value={newSalespersonName}
                  onChange={(e) => setNewSalespersonName(e.target.value)}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="whatsapp" className="text-right">
                  WhatsApp
                </Label>
                <Input
                  id="whatsapp"
                  placeholder="Ex: 5511999998888"
                  value={newSalespersonWhatsapp}
                  onChange={(e) => setNewSalespersonWhatsapp(e.target.value)}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
                <Button type="submit" onClick={handleAddSalesperson}>Adicionar Vendedor</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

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
