
"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import type { Salesperson } from "@/lib/types";

const salespersonFormSchema = z.object({
  name: z.string().min(2, { message: "O nome deve ter pelo menos 2 caracteres." }),
  whatsapp: z.string().min(10, { message: "O número do WhatsApp é inválido." }),
});

type SalespersonFormValues = z.infer<typeof salespersonFormSchema>;

interface SalespersonFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  salesperson?: Salesperson | null;
  onSave: (data: SalespersonFormValues & { id?: string }) => Promise<void>;
}

export function SalespersonForm({
  open,
  onOpenChange,
  salesperson,
  onSave,
}: SalespersonFormProps) {
  const form = useForm<SalespersonFormValues>({
    resolver: zodResolver(salespersonFormSchema),
    defaultValues: {
        name: "",
        whatsapp: "",
    },
  });

  const isEditing = !!salesperson;
  const isSubmitting = form.formState.isSubmitting;

  useEffect(() => {
    if (open) {
      form.reset(salesperson ? { name: salesperson.name, whatsapp: salesperson.whatsapp } : { name: "", whatsapp: "" });
    }
  }, [open, salesperson, form]);

  const handleSubmit = async (values: SalespersonFormValues) => {
    const dataToSave = { ...values, id: isEditing ? salesperson?.id : undefined };
    await onSave(dataToSave);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => {
          if (isSubmitting) e.preventDefault();
      }}>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)}>
                <DialogHeader>
                  <DialogTitle>{isEditing ? "Editar Vendedor" : "Adicionar Novo Vendedor"}</DialogTitle>
                  <DialogDescription>
                    {isEditing ? "Atualize os dados do vendedor." : "Preencha os dados para cadastrar um novo vendedor."}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="grid grid-cols-4 items-center gap-4">
                        <FormLabel className="text-right">Nome</FormLabel>
                        <FormControl className="col-span-3">
                          <Input placeholder="Ex: João Silva" {...field} disabled={isSubmitting} />
                        </FormControl>
                        <FormMessage className="col-start-2 col-span-3" />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="whatsapp"
                    render={({ field }) => (
                      <FormItem className="grid grid-cols-4 items-center gap-4">
                        <FormLabel className="text-right">WhatsApp</FormLabel>
                        <FormControl className="col-span-3">
                          <Input placeholder="Ex: 5511999998888" {...field} disabled={isSubmitting} />
                        </FormControl>
                        <FormMessage className="col-start-2 col-span-3" />
                      </FormItem>
                    )}
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Salvando..." : (isEditing ? "Salvar Alterações" : "Adicionar Vendedor")}
                  </Button>
                </DialogFooter>
            </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
