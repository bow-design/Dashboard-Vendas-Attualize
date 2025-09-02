"use client";

import { useState, ChangeEvent } from "react";
import { useRouter } from "next/navigation";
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
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { vendedores } from "@/lib/data";
import type { Salesperson } from "@/lib/types";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import Link from "next/link";
import { PlusCircle, User as UserIcon } from "lucide-react";

export default function VendedoresPage() {
  const router = useRouter();
  const [salespeople, setSalespeople] = useState<Salesperson[]>(vendedores);
  const [newSalespersonName, setNewSalespersonName] = useState("");
  const [newSalespersonWhatsapp, setNewSalespersonWhatsapp] = useState("");
  const [newSalespersonAvatar, setNewSalespersonAvatar] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewSalespersonAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSalesperson = () => {
    if (newSalespersonName.trim() && newSalespersonWhatsapp.trim()) {
      const newSalesperson: Salesperson = {
        name: newSalespersonName,
        avatar: newSalespersonAvatar || `https://i.pravatar.cc/40?u=${newSalespersonName}`,
        sales: 0,
        whatsapp: newSalespersonWhatsapp,
      };
      setSalespeople([...salespeople, newSalesperson]);
      setNewSalespersonName("");
      setNewSalespersonWhatsapp("");
      setNewSalespersonAvatar(null);
      setIsDialogOpen(false); 
    }
  };
  
  const resetForm = () => {
    setNewSalespersonName("");
    setNewSalespersonWhatsapp("");
    setNewSalespersonAvatar(null);
  }

  const handleRowClick = (vendedor: Salesperson, e: React.MouseEvent<HTMLTableRowElement>) => {
    // Evita a navegação se o clique foi em um elemento interativo como o botão do WhatsApp
    if ((e.target as HTMLElement).closest('a, button')) {
      return;
    }
    router.push(`/vendedores/${encodeURIComponent(vendedor.name)}`);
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
        <Dialog open={isDialogOpen} onOpenChange={(isOpen) => {
            setIsDialogOpen(isOpen);
            if (!isOpen) {
                resetForm();
            }
        }}>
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
              <div className="flex flex-col items-center gap-4">
                <Label htmlFor="avatar-upload" className="cursor-pointer">
                  <Avatar className="h-24 w-24">
                    {newSalespersonAvatar ? (
                      <AvatarImage src={newSalespersonAvatar} alt="Avatar do Vendedor" />
                    ) : (
                       <UserIcon className="h-12 w-12 text-muted-foreground" />
                    )}
                    <AvatarFallback>
                      {newSalespersonName
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </Label>
                <Input id="avatar-upload" type="file" onChange={handleAvatarChange} className="hidden" accept="image/*" />
                 <Label htmlFor="avatar-upload" className="text-sm text-primary underline-offset-4 hover:underline cursor-pointer">
                    Fazer upload de imagem
                </Label>
              </div>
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
                <TableRow key={vendedor.name} onClick={(e) => handleRowClick(vendedor, e)} className="cursor-pointer hover:bg-muted/20">
                    <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={vendedor.avatar} alt={vendedor.name} />
                                <AvatarFallback>{vendedor.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                            </Avatar>
                            {vendedor.name}
                        </div>
                    </TableCell>
                  <TableCell>{vendedor.whatsapp}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" asChild>
                      <a href={`https://wa.me/${vendedor.whatsapp}`} target="_blank" rel="noopener noreferrer">
                        <WhatsappIcon className="h-4 w-4 text-green-500" />
                      </a>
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
