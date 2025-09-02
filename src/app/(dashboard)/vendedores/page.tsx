"use client";

import { useState } from "react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Salesperson } from "@/lib/types";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { PlusCircle } from "lucide-react";
import { useAppContext } from "@/context/app-provider";
import { SalespersonForm } from "@/components/salesperson-form";

export default function VendedoresPage() {
  const router = useRouter();
  const { salespeople, addSalesperson } = useAppContext();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const handleRowClick = (vendedor: Salesperson, e: React.MouseEvent<HTMLTableRowElement>) => {
    // Evita o gatilho da linha ao clicar em botões ou links dentro dela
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
            <SalespersonForm
              addSalesperson={addSalesperson}
              onFinished={() => setIsDialogOpen(false)}
            />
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
