"use client";

import { useState, ReactNode, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Client, ClientStatus } from "@/lib/types";
import { useAppContext } from "@/context/app-provider";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "./ui/calendar";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Timestamp } from "firebase/firestore";

interface ClientFormDialogProps {
  client?: Omit<Client, 'userId'>;
  trigger?: ReactNode;
  children?: ReactNode;
  onClientAdded?: (client: Omit<Client, 'id' | 'date' | 'userId'> & { date?: Date }) => void;
  onClientUpdated?: (client: Omit<Client, 'userId'>) => void;
}

export function ClientFormDialog({ client, trigger, children, onClientAdded, onClientUpdated }: ClientFormDialogProps) {
  const { salespeople, addClient, updateClient } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [salesperson, setSalesperson] = useState("");
  const [status, setStatus] = useState<ClientStatus>("Negociando");
  const [value, setValue] = useState(0);
  const [date, setDate] = useState<Date | undefined>(new Date());

  const isEditing = !!client;

  useEffect(() => {
    if (client && isOpen) {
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
      }
    }
  }, [client, isOpen]);

  const resetForm = () => {
    if (!isEditing) {
      setName("");
      setCity("");
      setSalesperson("");
      setStatus("Negociando");
      setValue(0);
      setDate(new Date());
    }
  };

  const handleSubmit = () => {
    if (isEditing && client && updateClient) {
      updateClient({
        id: client.id,
        name,
        city,
        salesperson,
        status,
        value: Number(value) || 0,
        date: date || new Date(),
      });
    } else if (onClientAdded) {
      addClient({
        name,
        city,
        salesperson,
        status,
        value: Number(value) || 0,
        date: date || new Date(),
      });
    }
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
        setIsOpen(open);
        if (!open) {
            resetForm();
        }
    }}>
      <DialogTrigger asChild>
        {trigger || children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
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
            <Select value={salesperson} onValueChange={setSalesperson}>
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
             <Select value={status} onValueChange={(value) => setStatus(value as ClientStatus)}>
                <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione a situação" />
                </SelectTrigger>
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
          <Button onClick={handleSubmit}>{isEditing ? "Salvar Alterações" : "Adicionar Cliente"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
