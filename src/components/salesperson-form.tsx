"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DialogFooter } from "@/components/ui/dialog";
import { useAppContext } from "@/context/app-provider";
import { useToast } from "@/hooks/use-toast";

interface SalespersonFormProps {
  onFinished: () => void;
}

export function SalespersonForm({ onFinished }: SalespersonFormProps) {
  const { addSalesperson } = useAppContext();
  const { toast } = useToast();

  const [newSalespersonName, setNewSalespersonName] = useState("");
  const [newSalespersonWhatsapp, setNewSalespersonWhatsapp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newSalespersonName.trim() || !newSalespersonWhatsapp.trim() || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      await addSalesperson({
        name: newSalespersonName,
        whatsapp: newSalespersonWhatsapp,
      });
      toast({
        title: "Sucesso!",
        description: "Novo vendedor adicionado.",
      });
      setNewSalespersonName("");
      setNewSalespersonWhatsapp("");
      onFinished(); // Chama a função para fechar o diálogo
    } catch (error) {
      console.error("Erro ao adicionar vendedor:", error);
      toast({
        variant: "destructive",
        title: "Erro ao adicionar vendedor",
        description: "Não foi possível salvar os dados. Verifique suas regras do Firestore e tente novamente.",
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
            value={newSalespersonName}
            onChange={(e) => setNewSalespersonName(e.target.value)}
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
            value={newSalespersonWhatsapp}
            onChange={(e) => setNewSalespersonWhatsapp(e.target.value)}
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
