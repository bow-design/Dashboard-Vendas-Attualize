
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
import type { Salesperson } from "@/lib/types";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { useAppContext } from "@/context/app-provider";
import { SalespersonForm } from "@/components/salesperson-form";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import { useToast } from "@/hooks/use-toast";

export default function VendedoresPage() {
  const router = useRouter();
  const { salespeople, addSalesperson, updateSalesperson, deleteSalesperson } = useAppContext();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSalesperson, setEditingSalesperson] = useState<Salesperson | null>(null);
  const { toast } = useToast();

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
    toast({ title: "Sucesso!", description: "Vendedor excluído." });
  }

  const navigateToDashboard = (salespersonName: string) => {
    router.push(`/vendedores/${encodeURIComponent(salespersonName)}`);
  }

  const handleSaveSalesperson = async (data: { name: string, whatsapp: string }) => {
    try {
      if (editingSalesperson) {
        await updateSalesperson({
          id: editingSalesperson.id,
          name: data.name,
          whatsapp: data.whatsapp,
        });
        toast({
          title: "Sucesso!",
          description: "Vendedor atualizado.",
        });
      } else {
        await addSalesperson({
          name: data.name,
          whatsapp: data.whatsapp,
        });
        toast({
          title: "Sucesso!",
          description: "Novo vendedor adicionado.",
        });
      }
      setIsFormOpen(false);
    } catch (error) {
      console.error("Erro ao salvar vendedor:", error);
      toast({
        variant: "destructive",
        title: "Erro ao salvar vendedor",
        description: "Não foi possível salvar os dados. Tente novamente.",
      });
    }
  };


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
                  <TableHead>Dashboard</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {salespeople.map((vendedor) => (
                  <TableRow key={vendedor.id}>
                    <TableCell className="font-medium">
                        {vendedor.name}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {vendedor.whatsapp}
                        <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
                           <a href={`https://wa.me/${vendedor.whatsapp}`} target="_blank" rel="noopener noreferrer">
                              <WhatsappIcon className="h-4 w-4 text-green-500" />
                            </a>
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button variant="default" size="sm" onClick={() => navigateToDashboard(vendedor.name)}>
                        Acessar
                      </Button>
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
                            <DropdownMenuItem onSelect={() => handleOpenEditForm(vendedor)}>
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
        onSave={handleSaveSalesperson}
      />
    </>
  );
}
