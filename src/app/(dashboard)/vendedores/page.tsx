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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Salesperson } from "@/lib/types";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { useAppContext } from "@/context/app-provider";
import { SalespersonForm } from "@/components/salesperson-form";

export default function VendedoresPage() {
  const router = useRouter();
  const { salespeople, addSalesperson, updateSalesperson, deleteSalesperson } = useAppContext();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSalesperson, setEditingSalesperson] = useState<Salesperson | null>(null);

  const handleRowClick = (vendedor: Salesperson, e: React.MouseEvent<HTMLTableRowElement>) => {
    // Evita o gatilho da linha ao clicar em botões ou links dentro dela
    if ((e.target as HTMLElement).closest('a, button')) {
      return;
    }
    router.push(`/vendedores/${encodeURIComponent(vendedor.name)}`);
  };

  const handleOpenAddForm = () => {
    setEditingSalesperson(null);
    setIsFormOpen(true);
  };
  
  const handleOpenEditForm = (salesperson: Salesperson) => {
    setEditingSalesperson(salesperson);
    setIsFormOpen(true);
  };

  const handleDelete = (salespersonId: string) => {
    deleteSalesperson(salespersonId);
  }

  return (
    <>
      <div className="flex-1 p-4 md:p-8 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Vendedores</h2>
            <p className="text-muted-foreground">
              Gerencie sua equipe de vendas.
            </p>
          </div>
          <Button onClick={handleOpenAddForm}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Adicionar Vendedor
          </Button>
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
                       <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Abrir menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Ações</DropdownMenuLabel>
                            <DropdownMenuItem onSelect={() => handleOpenEditForm(vendedor)}>
                                Editar
                            </DropdownMenuItem>
                             <DropdownMenuItem onSelect={() => window.open(`https://wa.me/${vendedor.whatsapp}`, '_blank')}>
                                WhatsApp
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
                                    Essa ação não pode ser desfeita. Isso excluirá permanentemente o vendedor.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDelete(vendedor.id)}>Excluir</AlertDialogAction>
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
      
      <SalespersonForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        salesperson={editingSalesperson}
        addSalesperson={addSalesperson}
        updateSalesperson={updateSalesperson}
        onFinished={() => setIsFormOpen(false)}
      />
    </>
  );
}
