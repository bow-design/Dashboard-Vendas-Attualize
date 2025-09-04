
"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppContext } from "@/context/app-provider";
import type { Client } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

const clientFormSchema = z.object({
  name: z.string().min(2, { message: "O nome deve ter pelo menos 2 caracteres." }),
  city: z.string().min(2, { message: "A cidade deve ter pelo menos 2 caracteres." }),
  salesperson: z.string().min(1, { message: "Selecione um vendedor." }),
  status: z.enum(["Negociando", "Fechado", "Desistiu", "Não respondeu"]),
  value: z.coerce.number().min(0, { message: "O valor deve ser positivo." }),
});

type ClientFormValues = z.infer<typeof clientFormSchema>;

interface ClientFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client?: Client | null;
  onClientAdded?: (data: Omit<Client, 'id' | 'userId' | 'date'>) => Promise<void>;
  onClientUpdated?: (data: Client) => Promise<void>;
}

export default function ClientFormDialog({
  open,
  onOpenChange,
  client,
  onClientAdded,
  onClientUpdated,
}: ClientFormDialogProps) {
  const { salespeople, loading } = useAppContext();
  const { toast } = useToast();
  
  const form = useForm<ClientFormValues>({
    resolver: zodResolver(clientFormSchema),
    defaultValues: {
      name: "",
      city: "",
      salesperson: "",
      status: "Negociando",
      value: 0,
    },
  });

  const isEditing = !!client;
  const isSubmitting = form.formState.isSubmitting;

  useEffect(() => {
    if (open && client) {
      form.reset({
        name: client.name,
        city: client.city,
        salesperson: client.salesperson,
        status: client.status,
        value: client.value,
      });
    } else if (open && !client) {
      form.reset({
        name: "",
        city: "",
        salesperson: salespeople.length > 0 ? salespeople[0].name : "",
        status: "Negociando",
        value: 0,
      });
    }
  }, [open, client, form, salespeople]);

  const handleSubmit = async (values: ClientFormValues) => {
    try {
      if (isEditing && client && onClientUpdated) {
        await onClientUpdated({ ...client, ...values });
        toast({ title: "Sucesso!", description: "Cliente atualizado." });
      } else if (onClientAdded) {
        await onClientAdded(values);
        toast({ title: "Sucesso!", description: "Novo cliente adicionado." });
      }
      onOpenChange(false);
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Erro ao salvar cliente",
        description: "Não foi possível salvar os dados. Tente novamente.",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px]" onInteractOutside={(e) => {
          if (isSubmitting) e.preventDefault();
      }}>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)}>
                <DialogHeader>
                  <DialogTitle>{isEditing ? "Editar Cliente" : "Adicionar Novo Cliente"}</DialogTitle>
                  <DialogDescription>
                    {isEditing ? "Atualize os dados do cliente." : "Preencha os dados para cadastrar um novo cliente."}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nome do Cliente</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: Organizações Tabajara" {...field} disabled={isSubmitting} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Cidade</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: São Paulo" {...field} disabled={isSubmitting} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="salesperson"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Vendedor Responsável</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value} disabled={isSubmitting || loading}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder={loading ? "Carregando..." : "Selecione um vendedor"} />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {!loading && salespeople.map((v) => (
                                <SelectItem key={v.id} value={v.name}>{v.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                   <div className="grid grid-cols-2 gap-4">
                     <FormField
                        control={form.control}
                        name="value"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Valor do Orçamento (R$)</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="Ex: 5000" {...field} disabled={isSubmitting} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Situação</FormLabel>
                             <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value} disabled={isSubmitting}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Selecione a situação" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="Negociando">Negociando</SelectItem>
                                  <SelectItem value="Fechado">Fechado</SelectItem>
                                  <SelectItem value="Desistiu">Desistiu</SelectItem>
                                  <SelectItem value="Não respondeu">Não respondeu</SelectItem>
                                </SelectContent>
                              </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                   </div>
                </div>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting}>
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={isSubmitting || loading}>
                    {isSubmitting ? "Salvando..." : (isEditing ? "Salvar Alterações" : "Adicionar Cliente")}
                  </Button>
                </DialogFooter>
            </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

    