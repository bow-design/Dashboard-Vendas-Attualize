import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Handshake, CheckCircle, XCircle } from "lucide-react";
import { WhatsappIcon } from "../icons/whatsapp-icon";

export function StatsCards() {
  const stats = [
    {
      title: "Negociando",
      value: "1,234",
      change: "+19% do último mês",
      icon: <Handshake className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: "Fechado",
      value: "876",
      change: "+20.1% do último mês",
      icon: <CheckCircle className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: "Desistiu",
      value: "123",
      change: "-2% do último mês",
      icon: <XCircle className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: "Não respondeu",
      value: "57",
      change: "+5 desde ontem",
      icon: <WhatsappIcon className="h-5 w-5 text-muted-foreground" />,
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
