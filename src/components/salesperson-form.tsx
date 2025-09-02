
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
import type { Salesperson } from "@/lib/types";

interface SalespersonFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  salesperson?: Salesperson | null;
  onSave: (data: { name: string; whatsapp: string }) => Promise<void>;
}

export function SalespersonForm({
  open,
  onOpenChange,
  salesperson,
  onSave,
}: SalespersonFormProps) {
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
      setName("");
      setWhatsapp("");
      setIsSubmitting(false); 
    }
  }, [salesperson, open]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSave({ name, whatsapp });
      onOpenChange(false);
    } catch (error) {
      console.error("Falha ao salvar no formulário:", error);
      // O toast de erro será mostrado na página pai, que tem o contexto do toast.
    } finally {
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
