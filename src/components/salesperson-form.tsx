"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import type { Salesperson } from "@/lib/types";

interface SalespersonFormProps {
  onFinished: () => void;
  addSalesperson: (salesperson: Omit<Salesperson, 'sales' | 'id' | 'userId' | 'avatar'>) => Promise<void>;
}

export function SalespersonForm({ onFinished, addSalesperson }: SalespersonFormProps) {
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim() || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      await addSalesperson({
        name: name,
        whatsapp: whatsapp,
      });
      toast({
        title: "Sucesso!",
        description: "Novo vendedor adicionado.",
      });
      setName("");
      setWhatsapp("");
      onFinished(); 
    } catch (error) {
      console.error("Erro ao adicionar vendedor:", error);
      toast({
        variant: "destructive",
        title: "Erro ao adicionar vendedor",
        description: "Não foi possível salvar os dados. Tente novamente.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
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
          {isSubmitting ? "Adicionando..." : "Adicionar Vendedor"}
        </Button>
      </DialogFooter>
    </form>
  );
}
