
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Client, ClientStatus } from "@/lib/types";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "./ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Timestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { useAppContext } from "@/context/app-provider";

interface ClientFormDialogProps {
  client?: Omit<Client, 'date'> & { date: Date | Timestamp };
  onClientAdded?: (client: Omit<Client, 'id' | 'userId' | 'date'> & { date?: Date }) => Promise<void>;
  onClientUpdated?: (client: Omit<Client, 'date'> & { date: Date | Timestamp }) => Promise<void>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ClientFormDialog({ open, onOpenChange, client, onClientAdded, onClientUpdated }: ClientFormDialogProps) {
  const { salespeople } = useAppContext();
  const { toast } = useToast();
  
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [salesperson, setSalesperson] = useState("");
  const [status, setStatus] = useState<ClientStatus>("Negociando");
  const [value, setValue] = useState(0);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditing = !!client;

  useEffect(() => {
    if (client && open) {
      setName(client.name || "");
      setCity(client.city || "");
      setSalesperson(client.salesperson || "");
      setStatus(client.status || "Negociando");
      setValue(client.value || 0);
      const clientDate = client.date;
      if (clientDate instanceof Timestamp) {
        setDate(clientDate.toDate());
      } else if (clientDate instanceof Date) {
        setDate(clientDate);
      } else {
        setDate(new Date());
      }
    } else if (!open) {
      resetForm();
    }
  }, [client, open]);

  const resetForm = () => {
    setName("");
    setCity("");
    setSalesperson("");
    setStatus("Negociando");
    setValue(0);
    setDate(new Date());
    setIsSubmitting(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    try {
      if (isEditing && client && onClientUpdated) {
        await onClientUpdated({
          id: client.id,
          name,
          city,
          salesperson,
          status,
          value: Number(value) || 0,
          date: date || new Date(),
          userId: client.userId
        });
         toast({ title: "Sucesso!", description: "Cliente atualizado." });
      } else if (!isEditing && onClientAdded) {
        await onClientAdded({
          name,
          city,
          salesperson,
          status,
          value: Number(value) || 0,
          date: date || new Date(),
        });
        toast({ title: "Sucesso!", description: "Novo cliente adicionado." });
      }
      onOpenChange(false);
    } catch (error) {
       console.error("Erro ao salvar cliente:", error);
       toast({
        variant: "destructive",
        title: "Erro ao salvar cliente",
        description: "Não foi possível salvar os dados. Tente novamente.",
      });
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
              <DialogTitle>{isEditing ? "Editar Cliente" : "Adicionar Novo Cliente"}</DialogTitle>
              <DialogDescription>
                {isEditing ? "Atualize os dados do cliente." : "Preencha os dados para cadastrar um novo cliente."}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Nome
                </Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="col-span-3"
                  placeholder="Nome do cliente"
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="city" className="text-right">
                  Cidade
                </Label>
                <Input
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="col-span-3"
                  placeholder="Cidade do cliente"
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="value" className="text-right">
                  Valor
                </Label>
                <Input
                  id="value"
                  type="number"
                  value={value}
                  onChange={(e) => setValue(Number(e.target.value))}
                  className="col-span-3"
                  placeholder="Valor da venda"
                  disabled={isSubmitting}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="date" className="text-right">
                    Data
                  </Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "col-span-3 justify-start text-left font-normal",
                          !date && "text-muted-foreground"
                        )}
                        disabled={isSubmitting}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Escolha uma data</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="salesperson" className="text-right">
                  Vendedor
                </Label>
                <Select value={salesperson} onValueChange={setSalesperson} disabled={isSubmitting} required>
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Selecione um vendedor" />
                    </SelectTrigger>
                    <SelectContent>
                        {salespeople.map(v => (
                            <SelectItem key={v.id} value={v.name}>{v.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="status" className="text-right">
                  Situação
                </Label>
                <Select value={status} onValueChange={(value) => setStatus(value as ClientStatus)} disabled={isSubmitting}>
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Selecione a situação" />
                    </Trigger>
                    <SelectContent>
                        <SelectItem value="Negociando">Negociando</SelectItem>
                        <SelectItem value="Fechado">Fechado</SelectItem>
                        <SelectItem value="Desistiu">Desistiu</SelectItem>
                        <SelectItem value="Não respondeu">Não respondeu</SelectItem>
                    </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Salvando..." : (isEditing ? "Salvar Alterações" : "Adicionar Cliente")}
              </Button>
            </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
