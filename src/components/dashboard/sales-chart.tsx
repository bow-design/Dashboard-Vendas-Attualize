"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartTooltipContent, ChartContainer } from "@/components/ui/chart";
import { useAppContext } from "@/context/app-provider";

const chartConfig = {
  total: {
    label: "Total",
    color: "hsl(var(--chart-1))",
  },
};

export function SalesChart() {
  const { monthlySales } = useAppContext();

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle>FATURAMENTO ANO</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlySales} margin={{ top: 20, right: 20, left: -20, bottom: 5 }}>
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis domain={[0, 5000000]} stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `R$ ${value / 1000}k`} />
                    <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" formatter={(value, name, payload) => {
                        return (
                           <div className="flex flex-col gap-0.5">
                                <span className="font-semibold capitalize">{payload.payload.month}</span>
                                <span className="text-muted-foreground">{new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value as number)}</span>
                           </div>
                        )
                    }} />} />
                    <Bar dataKey="total" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
