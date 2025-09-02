import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Handshake, CheckCircle, XCircle } from "lucide-react";
import { WhatsappIcon } from "../icons/whatsapp-icon";
import type { ClientStatus } from "@/lib/types";
import { useAppContext } from "@/context/app-provider";

interface StatsCardsProps {
  statusCounts: Record<ClientStatus, number>;
}

export function StatsCards({ statusCounts }: StatsCardsProps) {
  const { newClientsThisMonth } = useAppContext();

  const stats = [
    {
      title: "Negociando",
      value: statusCounts["Negociando"] || 0,
      icon: <Handshake className="h-5 w-5 text-muted-foreground" />,
      change: `+${newClientsThisMonth.Negociando || 0} este mês`,
    },
    {
      title: "Fechado",
      value: statusCounts["Fechado"] || 0,
      icon: <CheckCircle className="h-5 w-5 text-muted-foreground" />,
      change: `+${newClientsThisMonth.Fechado || 0} este mês`,
    },
    {
      title: "Desistiu",
      value: statusCounts["Desistiu"] || 0,
      icon: <XCircle className="h-5 w-5 text-muted-foreground" />,
      change: `+${newClientsThisMonth.Desistiu || 0} este mês`,
    },
    {
      title: "Não respondeu",
      value: statusCounts["Não respondeu"] || 0,
      icon: <WhatsappIcon className="h-5 w-5 text-muted-foreground" />,
      change: `+${newClientsThisMonth["Não respondeu"] || 0} este mês`,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card key={index} className="bg-card/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}