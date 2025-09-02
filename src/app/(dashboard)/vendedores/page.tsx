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
import type { Salesperson } from "@/lib/types";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { PlusCircle, User as UserIcon } from "lucide-react";
import { useAppContext } from "@/context/app-provider";
import { useToast } from "@/hooks/use-toast";

export default function VendedoresPage() {
  const router = useRouter();
  const { salespeople, addSalesperson } = useAppContext();
  const { toast } = useToast();
  const [newSalespersonName, setNewSalespersonName] = useState("");
  const [newSalespersonWhatsapp, setNewSalespersonWhatsapp] = useState("");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetForm = () => {
    setNewSalespersonName("");
    setNewSalespersonWhatsapp("");
    setAvatarPreview(null);
    setAvatarFile(null);
  }

  const handleAddSalesperson = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (newSalespersonName.trim() && newSalespersonWhatsapp.trim() && !isSubmitting) {
      setIsSubmitting(true);
      try {
        const newSalespersonData = {
          name: newSalespersonName,
          whatsapp: newSalespersonWhatsapp,
        };
        await addSalesperson(newSalespersonData, avatarFile);
        toast({
          title: "Sucesso!",
          description: "Novo vendedor adicionado.",
        });
        resetForm();
        setIsDialogOpen(false); 
      } catch (error) {
        console.error("Erro ao adicionar vendedor:", error);
        toast({
          variant: "destructive",
          title: "Erro ao adicionar vendedor",
          description: "Não foi possível fazer o upload da imagem ou salvar os dados. Tente novamente.",
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };
  
  const handleRowClick = (vendedor: Salesperson, e: React.MouseEvent<HTMLTableRowElement>) => {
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
            <form onSubmit={handleAddSalesperson}>
              <div className="grid gap-4 py-4">
                <div className="flex flex-col items-center gap-4">
                  <Label htmlFor="avatar-upload" className="cursor-pointer">
                    <Avatar className="h-24 w-24">
                      {avatarPreview ? (
                        <AvatarImage src={avatarPreview} alt="Avatar do Vendedor" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-muted rounded-full">
                          <UserIcon className="h-12 w-12 text-muted-foreground" />
                        </div>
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
                    required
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
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Adicionando..." : "Adicionar Vendedor"}
                  </Button>
              </DialogFooter>
            </form>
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
                <TableRow key={vendedor.id} onClick={(e) => handleRowClick(vendedor, e)} className="cursor-pointer hover:bg-muted/20">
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
