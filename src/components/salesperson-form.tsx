"use client";

import { useState, useEffect } from "react";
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
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import type { Salesperson } from "@/lib/types";

interface SalespersonFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  salesperson?: Salesperson | null;
  addSalesperson: (salesperson: Omit<Salesperson, 'sales' | 'id' | 'userId' | 'avatar'>) => Promise<void>;
  updateSalesperson: (salesperson: Pick<Salesperson, 'id' | 'name' | 'whatsapp'>) => Promise<void>;
}

export function SalespersonForm({
  open,
  onOpenChange,
  salesperson,
  addSalesperson,
  updateSalesperson,
}: SalespersonFormProps) {
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const isEditing = !!salesperson;

  useEffect(() => {
    if (salesperson && open) {
      setName(salesperson.name);
      setWhatsapp(salesperson.whatsapp);
    } 
    if (!open) {
      // Reset form when dialog is closed
      setName("");
      setWhatsapp("");
      setIsSubmitting(false); // Ensure submitting state is reset
    }
  }, [salesperson, open]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim() || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      if (isEditing && salesperson) {
        await updateSalesperson({
            id: salesperson.id,
            name,
            whatsapp,
        });
        toast({
          title: "Sucesso!",
          description: "Vendedor atualizado.",
        });
      } else {
        await addSalesperson({
          name: name,
          whatsapp: whatsapp,
        });
        toast({
          title: "Sucesso!",
          description: "Novo vendedor adicionado.",
        });
      }
      onOpenChange(false); // Close dialog on success
    } catch (error) {
      console.error("Erro ao salvar vendedor:", error);
      toast({
        variant: "destructive",
        title: "Erro ao salvar vendedor",
        description: "Não foi possível salvar os dados. Tente novamente.",
      });
    } finally {
      // This will run regardless of success or failure
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => {
          if (isSubmitting) e.preventDefault();
      }}>
         <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>{isEditing ? "Editar Vendedor" : "Adicionar Novo Vendedor"}</DialogTitle>
              <DialogDescription>
                {isEditing ? "Atualize os dados do vendedor." : "Preencha os dados para cadastrar um novo vendedor."}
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
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="col-span-3"
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="whatsapp" className="text-right">
                  WhatsApp
                </Label>
                <Input
                  id="whatsapp"
                  placeholder="Ex: 5511999998888"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="col-span-3"
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Salvando..." : (isEditing ? "Salvar Alterações" : "Adicionar Vendedor")}
              </Button>
            </DialogFooter>
         </form>
      </DialogContent>
    </Dialog>
  );
}
