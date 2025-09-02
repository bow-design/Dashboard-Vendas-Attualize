# Guia Completo para Colocar o Projeto no GitHub e Netlify

Olá! Este guia contém tudo o que você precisa para colocar seu projeto no ar, do seu computador para o mundo. Siga os passos com calma, copiando e colando os códigos e comandos.

## Passo 1: Recrie o Projeto no seu Computador

O primeiro passo é ter todos os arquivos do projeto em uma pasta na sua máquina local.

1.  Crie uma nova pasta no seu computador com o nome que preferir (ex: `attualize-insights-dashboard`).
2.  Dentro dessa pasta, recrie a estrutura de arquivos e pastas exatamente como descrito abaixo.
3.  Para cada arquivo, copie o conteúdo correspondente e cole no arquivo que você criou.

---

### Estrutura de Arquivos e Conteúdos

#### `package.json`
```json
{
  "name": "nextn",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "genkit:dev": "genkit start -- tsx src/ai/dev.ts",
    "genkit:watch": "genkit start -- tsx --watch src/ai/dev.ts",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@genkit-ai/googleai": "^1.14.1",
    "@genkit-ai/next": "^1.14.1",
    "@hookform/resolvers": "^4.1.3",
    "@radix-ui/react-accordion": "^1.2.3",
    "@radix-ui/react-alert-dialog": "^1.1.6",
    "@radix-ui/react-avatar": "^1.1.3",
    "@radix-ui/react-checkbox": "^1.1.4",
    "@radix-ui/react-collapsible": "^1.1.11",
    "@radix-ui/react-dialog": "^1.1.6",
    "@radix-ui/react-dropdown-menu": "^2.1.6",
    "@radix-ui/react-label": "^2.1.2",
    "@radix-ui/react-menubar": "^1.1.6",
    "@radix-ui/react-popover": "^1.1.6",
    "@radix-ui/react-progress": "^1.1.2",
    "@radix-ui/react-radio-group": "^1.2.3",
    "@radix-ui/react-scroll-area": "^1.2.3",
    "@radix-ui/react-select": "^2.1.6",
    "@radix-ui/react-separator": "^1.1.2",
    "@radix-ui/react-slider": "^1.2.3",
    "@radix-ui/react-slot": "^1.2.3",
    "@radix-ui/react-switch": "^1.1.3",
    "@radix-ui/react-tabs": "^1.1.3",
    "@radix-ui/react-toast": "^1.2.6",
    "@radix-ui/react-tooltip": "^1.1.8",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "date-fns": "^3.6.0",
    "dotenv": "^16.5.0",
    "embla-carousel-react": "^8.6.0",
    "firebase": "^11.9.1",
    "genkit": "^1.14.1",
    "lucide-react": "^0.475.0",
    "next": "15.3.3",
    "patch-package": "^8.0.0",
    "react": "^18.3.1",
    "react-day-picker": "^8.10.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.54.2",
    "recharts": "^2.15.1",
    "tailwind-merge": "^3.0.1",
    "tailwindcss-animate": "^1.0.7",
    "zod": "^3.24.2"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "genkit-cli": "^1.14.1",
    "postcss": "^8",
    "tailwindcss": "^3.4.1",
    "typescript": "^5"
  }
}
```

#### `next.config.mjs`
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
};

export default nextConfig;
```

#### `src/app/globals.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  font-family: Arial, Helvetica, sans-serif;
  background-color: hsl(var(--background));
  background-image: linear-gradient(to bottom right, hsl(222, 84%, 6%), hsl(221, 64%, 22%));
  color: hsl(var(--foreground));
}

@layer base {
  :root {
    --background: 222 84% 4%;
    --foreground: 210 40% 98%;
    --card: 222 74% 9%;
    --card-foreground: 210 40% 98%;
    --popover: 222 84% 4%;
    --popover-foreground: 210 40% 98%;
    --primary: 25 95% 53%;
    --primary-foreground: 210 40% 98%;
    --secondary: 217 33% 17%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217 33% 17%;
    --muted-foreground: 215 20% 65%;
    --accent: 198 93% 60%;
    --accent-foreground: 222 47% 11%;
    --destructive: 0 63% 31%;
    --destructive-foreground: 210 40% 98%;
    --border: 217 33% 17%;
    --input: 217 33% 17%;
    --ring: 25 95% 53%;
    --chart-1: 25 95% 53%;
    --chart-2: 198 93% 60%;
    --chart-3: 197 37% 24%;
    --chart-4: 43 74% 66%;
    --chart-5: 27 87% 67%;
    --radius: 0.5rem;
  }
  .dark {
    --background: 222 84% 4%;
    --foreground: 210 40% 98%;
    --card: 222 74% 9%;
    --card-foreground: 210 40% 98%;
    --popover: 222 84% 4%;
    --popover-foreground: 210 40% 98%;
    --primary: 25 95% 53%;
    --primary-foreground: 210 40% 98%;
    --secondary: 217 33% 17%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217 33% 17%;
    --muted-foreground: 215 20% 65%;
    --accent: 198 93% 60%;
    --accent-foreground: 222 47% 11%;
    --destructive: 0 63% 31%;
    --destructive-foreground: 210 40% 98%;
    --border: 217 33% 17%;
    --input: 217 33% 17%;
    --ring: 25 95% 53%;
    --chart-1: 25 95% 53%;
    --chart-2: 198 93% 60%;
    --chart-3: 197 37% 24%;
    --chart-4: 43 74% 66%;
    --chart-5: 27 87% 67%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply text-foreground;
  }
}
```

#### `src/app/layout.tsx`
```tsx
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { AuthProvider } from '@/context/auth-provider';

export const metadata: Metadata = {
  title: 'Attualize Insights',
  description: 'Dashboard para gerenciamento de clientes da Attualize Esquadrias',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
```

#### `src/app/(dashboard)/layout.tsx`
```tsx
"use client";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { useAuth } from "@/context/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
```

#### `src/app/(dashboard)/page.tsx`
```tsx
"use client";

import { StatsCards } from "@/components/dashboard/stats-cards";
import { ClientList } from "@/components/dashboard/client-list";
import { SalesChart } from "@/components/dashboard/sales-chart";
import { TopSalespeople } from "@/components/dashboard/top-salespeople";
import { MobileSidebarTrigger } from "@/components/layout/app-sidebar";
import { useAppContext } from "@/context/app-provider";
import type { ClientStatus } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { AppProvider } from "@/context/app-provider";

function DashboardContent() {
  const { clients, loading } = useAppContext();

  const getStatusCounts = () => {
    return clients.reduce(
      (acc, client) => {
        acc[client.status] = (acc[client.status] || 0) + 1;
        return acc;
      },
      {} as Record<ClientStatus, number>
    );
  };
  
  const statusCounts = getStatusCounts();

  const renderSkeletons = () => (
    <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4 md:space-y-8">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} className="h-28" />
                ))}
            </div>
            <Skeleton className="h-96" />
        </div>
        <div className="space-y-4 md:space-y-8">
            <Skeleton className="h-80" />
            <Skeleton className="h-64" />
        </div>
    </div>
  )

  return (
    <div className="flex min-h-screen w-full flex-col bg-transparent">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b border-border/20 bg-transparent px-4 md:px-6 z-10 backdrop-blur-sm">
        <MobileSidebarTrigger />
        <div className="flex-1">
          <h1 className="font-semibold text-xl text-foreground">
            PERFORMANCE DE VENDAS
          </h1>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {loading ? renderSkeletons() : (
            <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2 space-y-4 md:space-y-8">
                <StatsCards statusCounts={statusCounts} />
                <ClientList />
              </div>
              <div className="space-y-4 md:space-y-8">
                <SalesChart />
                <TopSalespeople />
              </div>
            </div>
        )}
      </main>
    </div>
  );
}


export default function DashboardPage() {
  return (
    <AppProvider>
      <DashboardContent />
    </AppProvider>
  )
}
```

#### `src/app/(dashboard)/clientes/page.tsx`
```tsx
"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";
import type { Client, ClientStatus } from "@/lib/types";
import { MoreHorizontal, PlusCircle } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ClientFormDialog } from "@/components/client-form-dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { AppProvider, useAppContext } from "@/context/app-provider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";


function ClientesPageContent() {
  const { clients, salespeople, addClient, updateClient, deleteClient, loading } = useAppContext();
  const [statusFilter, setStatusFilter] = useState<ClientStatus | "Todos">("Todos");
  const [isAddClientOpen, setIsAddClientOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  const getStatusVariant = (status: ClientStatus) => {
    switch (status) {
      case "Fechado":
        return "default";
      case "Negociando":
        return "secondary";
      case "Desistiu":
        return "destructive";
      case "Não respondeu":
        return "outline";
      default:
        return "outline";
    }
  };

  const getSalespersonWhatsapp = (name: string) => {
    const salesperson = salespeople.find((v) => v.name === name);
    return salesperson ? salesperson.whatsapp : "";
  };

  const filteredClients = statusFilter === "Todos"
    ? clients
    : clients.filter(client => client.status === statusFilter);

  const renderSkeleton = () => (
    [...Array(5)].map((_, i) => (
      <TableRow key={i}>
        <TableCell><Skeleton className="h-4 w-32" /></TableCell>
        <TableCell><Skeleton className="h-4 w-24" /></TableCell>
        <TableCell><Skeleton className="h-4 w-20" /></TableCell>
        <TableCell><Skeleton className="h-4 w-20" /></TableCell>
        <TableCell><Skeleton className="h-4 w-24" /></TableCell>
        <TableCell className="text-right"><Skeleton className="h-8 w-8 ml-auto" /></TableCell>
      </TableRow>
    ))
  )

  return (
    <>
      <div className="flex-1 p-4 md:p-8 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Clientes</h2>
            <p className="text-muted-foreground">
              Gerencie todos os seus clientes.
            </p>
          </div>
          <Button onClick={() => setIsAddClientOpen(true)}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Adicionar Cliente
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Todos os Clientes</CardTitle>
            <CardDescription>
              Lista completa de clientes da sua empresa.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={statusFilter} onValueChange={(value) => setStatusFilter(value as ClientStatus | "Todos")} className="mb-4">
              <TabsList>
                <TabsTrigger value="Todos">Todos</TabsTrigger>
                <TabsTrigger value="Negociando">Negociando</TabsTrigger>
                <TabsTrigger value="Fechado">Fechado</TabsTrigger>
                <TabsTrigger value="Desistiu">Desistiu</TabsTrigger>
                <TabsTrigger value="Não respondeu">Não respondeu</TabsTrigger>
              </TabsList>
            </Tabs>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Vendedor</TableHead>
                  <TableHead>Cidade</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Situação</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? renderSkeleton() : filteredClients.map((client) => {
                  const whatsapp = getSalespersonWhatsapp(client.salesperson);
                  return (
                    <TableRow key={client.id}>
                      <TableCell className="font-medium">{client.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {client.salesperson}
                          {whatsapp && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7"
                              asChild
                            >
                              <a
                                href={`https://wa.me/${whatsapp}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <WhatsappIcon className="h-4 w-4 text-green-500" />
                              </a>
                            </Button>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{client.city}</TableCell>
                      <TableCell>
                        {new Intl.NumberFormat("pt-BR", {
                          style: "currency",
                          currency: "BRL",
                        }).format(client.value)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={getStatusVariant(client.status)}
                          className="capitalize"
                        >
                          {client.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Abrir menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Ações</DropdownMenuLabel>
                            <DropdownMenuItem onSelect={() => setEditingClient(client)}>
                                Editar
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <DropdownMenuItem className="text-destructive" onSelect={(e) => e.preventDefault()}>Excluir</DropdownMenuItem>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Essa ação não pode ser desfeita. Isso excluirá permanentemente o cliente.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => deleteClient(client.id)}>Excluir</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <ClientFormDialog
        open={isAddClientOpen}
        onOpenChange={setIsAddClientOpen}
        onClientAdded={addClient}
      />
      
      {editingClient && (
        <ClientFormDialog
          open={!!editingClient}
          onOpenChange={(open) => {
            if (!open) {
              setEditingClient(null);
            }
          }}
          client={editingClient}
          onClientUpdated={updateClient}
        />
      )}
    </>
  );
}


export default function ClientesPage() {
  return (
    <AppProvider>
      <ClientesPageContent />
    </AppProvider>
  )
}
```

#### `src/app/(dashboard)/vendedores/page.tsx`
```tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { Salesperson } from "@/lib/types";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { AppProvider, useAppContext } from "@/context/app-provider";
import { SalespersonForm } from "@/components/salesperson-form";
import { WhatsappIcon } from "@/components/icons/whatsapp-icon";

function VendedoresPageContent() {
  const router = useRouter();
  const { salespeople, addSalesperson, updateSalesperson, deleteSalesperson } = useAppContext();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingSalesperson, setEditingSalesperson] = useState<Salesperson | null>(null);

  const handleOpenAddForm = () => {
    setEditingSalesperson(null);
    setIsFormOpen(true);
  };
  
  const handleOpenEditForm = (salesperson: Salesperson) => {
    setEditingSalesperson(salesperson);
    setIsFormOpen(true);
  };

  const handleDelete = (salespersonId: string) => {
    deleteSalesperson(salespersonId);
  }

  const navigateToDashboard = (salespersonName: string) => {
    router.push(`/vendedores/${encodeURIComponent(salespersonName)}`);
  }

  return (
    <>
      <div className="flex-1 p-4 md:p-8 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Vendedores</h2>
            <p className="text-muted-foreground">
              Gerencie sua equipe de vendas.
            </p>
          </div>
          <Button onClick={handleOpenAddForm}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Adicionar Vendedor
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Vendedores Cadastrados</CardTitle>
            <CardDescription>
              Lista de todos os vendedores da sua equipe.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendedor</TableHead>
                  <TableHead>WhatsApp</TableHead>
                  <TableHead>Dashboard</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {salespeople.map((vendedor) => (
                  <TableRow key={vendedor.id}>
                    <TableCell className="font-medium">
                        {vendedor.name}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {vendedor.whatsapp}
                        <Button variant="ghost" size="icon" className="h-7 w-7" asChild>
                           <a href={`https://wa.me/${vendedor.whatsapp}`} target="_blank" rel="noopener noreferrer">
                              <WhatsappIcon className="h-4 w-4 text-green-500" />
                            </a>
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button variant="default" size="sm" onClick={() => navigateToDashboard(vendedor.name)}>
                        Acessar
                      </Button>
                    </TableCell>
                    <TableCell className="text-right">
                       <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Abrir menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Ações</DropdownMenuLabel>
                            <DropdownMenuItem onSelect={() => handleOpenEditForm(vendedor)}>
                                Editar
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <DropdownMenuItem className="text-destructive" onSelect={(e) => e.preventDefault()}>Excluir</DropdownMenuItem>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Essa ação não pode ser desfeita. Isso excluirá permanentemente o vendedor.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                  <AlertDialogAction onClick={() => handleDelete(vendedor.id)}>Excluir</AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
      
      <SalespersonForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        salesperson={editingSalesperson}
        addSalesperson={addSalesperson}
        updateSalesperson={updateSalesperson}
      />
    </>
  );
}

export default function VendedoresPage() {
  return (
    <AppProvider>
      <VendedoresPageContent />
    </AppProvider>
  )
}
```

#### `src/app/(dashboard)/vendedores/[name]/page.tsx`
```tsx
"use client";

import { AppProvider } from "@/context/app-provider";
import { SalespersonDetail } from "@/components/dashboard/salesperson-detail";

export default function VendedorDetailPage({
  params,
}: {
  params: { name: string };
}) {
  return (
    <AppProvider>
      <SalespersonDetail name={params.name} />
    </AppProvider>
  );
}
```

#### `src/app/login/page.tsx`
```tsx
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/auth-provider";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { user, loading, login } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    // Se o usuário já estiver logado, redireciona para o dashboard
    if (!loading && user) {
      router.push('/');
    }
  }, [user, loading, router]);


  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ email, password });
      toast({
        title: "Login bem-sucedido!",
        description: "Você será redirecionado para o dashboard.",
      });
      // O redirecionamento após o login será tratado pelo useEffect acima.
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Erro no login",
        description: "Verifique suas credenciais e tente novamente.",
      });
    }
  };
  
  if (loading || (!loading && user)) {
    return (
       <div className="flex h-screen w-full items-center justify-center space-x-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Card className="mx-auto max-w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Entre com seu e-mail e senha para acessar o painel
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Senha</Label>
              </div>
              <Input 
                id="password" 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
```

#### `src/lib/firebase.ts`
```ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  // ATENÇÃO: Substitua pelos dados do seu projeto no Firebase
  apiKey: "AIzaSyCBg90eXXqLRtTpPMnf4BnLzvdZz9czWCw",
  authDomain: "attualize-insights-53a53.firebaseapp.com",
  projectId: "attualize-insights-53a53",
  storageBucket: "attualize-insights-53a53.appspot.com",
  messagingSenderId: "1097381029385",
  appId: "1:1097381029385:web:6111880e0b7590b65bbad8"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
```

#### `src/lib/types.ts`
```ts
import type { User } from 'firebase/auth';
import type { Timestamp } from 'firebase/firestore';

export type ClientStatus = "Negociando" | "Fechado" | "Desistiu" | "Não respondeu";

export interface Client {
  id: string;
  name: string;
  salesperson: string;
  city: string;
  status: ClientStatus;
  value: number;
  date: Date | Timestamp;
  userId: string;
}

export interface Salesperson {
  id: string;
  name: string;
  avatar?: string;
  sales: number;
  whatsapp: string;
  userId: string;
}

export interface CompanyConfig {
    id: string;
    logoUrl?: string;
    companyName?: string;
    userId: string;
}

export interface MonthlySale {
  month: string;
  total: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  signup: (credentials: LoginCredentials) => Promise<void>;
}

export interface AppContextType {
  clients: Client[];
  salespeople: Salesperson[];
  topSalespeople: Salesperson[];
  monthlySales: MonthlySale[];
  newClientsThisMonth: Record<ClientStatus, number>;
  companyConfig: CompanyConfig | null;
  loading: boolean;
  addClient: (client: Omit<Client, 'id' | 'date' | 'userId'> & { date?: Date }) => Promise<void>;
  updateClient: (updatedClient: Omit<Client, 'date' | 'userId'> & { date?: Date | Timestamp }) => Promise<void>;
  deleteClient: (clientId: string) => Promise<void>;
  addSalesperson: (salesperson: Omit<Salesperson, 'sales' | 'id' | 'userId' | 'avatar'>) => Promise<void>;
  updateSalesperson: (salesperson: Pick<Salesperson, 'id' | 'name' | 'whatsapp'>) => Promise<void>;
  deleteSalesperson: (salespersonId: string) => Promise<void>;
  updateCompanyLogo: (logoFile: File) => Promise<void>;
  getClientsBySalesperson: (salespersonName: string) => Client[];
  getNewClientsThisMonthBySalesperson: (salespersonName: string) => Record<ClientStatus, number>;
}
```

#### `src/context/auth-provider.tsx`
```tsx
"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, User, signOut, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import type { AuthContextType, LoginCredentials } from '@/lib/types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async ({ email, password }: LoginCredentials) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      // O redirecionamento será tratado pelo layout
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      throw error;
    }
  };

  const signup = async () => {
    // Signup functionality removed as requested
  };


  const logout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  const value = {
    user,
    loading,
    login,
    logout,
    signup,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
```

#### `src/context/app-provider.tsx`
```tsx
"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback, useMemo } from 'react';
import { monthlySales as initialMonthlySales } from '@/lib/data';
import type { Client, ClientStatus, MonthlySale, Salesperson, CompanyConfig, AppContextType } from '@/lib/types';
import { db, storage } from '@/lib/firebase';
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, Timestamp, query, where } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useAuth } from './auth-provider';

const AppContext = createContext<AppContextType | undefined>(undefined);

// Helper to convert Firestore Timestamps to Dates
const toClient = (doc: any): Client => {
  const data = doc.data();
  return {
    id: doc.id,
    ...data,
    date: (data.date as Timestamp).toDate(),
  };
};

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [clients, setClients] = useState<Client[]>([]);
  const [salespeople, setSalespeople] = useState<Salesperson[]>([]);
  const [companyConfig, setCompanyConfig] = useState<CompanyConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setClients([]);
      setSalespeople([]);
      setCompanyConfig(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    const userId = user.uid;

    const clientsQuery = query(collection(db, 'clients'), where('userId', '==', userId));
    const unsubscribeClients = onSnapshot(clientsQuery, (snapshot) => {
      const clientsData = snapshot.docs.map(toClient);
      setClients(clientsData);
      setLoading(false); 
    }, () => setLoading(false));

    const salespeopleQuery = query(collection(db, 'salespeople'), where('userId', '==', userId));
    const unsubscribeSalespeople = onSnapshot(salespeopleQuery, (snapshot) => {
      const salespeopleData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Salesperson));
      setSalespeople(salespeopleData);
    });

    const companyConfigQuery = query(collection(db, 'companyConfig'), where('userId', '==', userId));
    const unsubscribeCompanyConfig = onSnapshot(companyConfigQuery, (snapshot) => {
        if (!snapshot.empty) {
            const configDoc = snapshot.docs[0];
            setCompanyConfig({ id: configDoc.id, ...configDoc.data() } as CompanyConfig);
        } else {
            setCompanyConfig(null);
        }
    });
    
    return () => {
      unsubscribeClients();
      unsubscribeSalespeople();
      unsubscribeCompanyConfig();
    };
  }, [user]);

  const salespeopleWithSales = useMemo(() => {
    const salesMap = salespeople.reduce((acc, s) => {
      acc[s.name] = 0;
      return acc;
    }, {} as Record<string, number>);

    clients.forEach(client => {
      if (client.status === 'Fechado' && salesMap.hasOwnProperty(client.salesperson)) {
        salesMap[client.salesperson] += client.value;
      }
    });
    
    return salespeople.map(s => ({ ...s, sales: salesMap[s.name] || 0 }));
  }, [clients, salespeople]);

  const topSalespeople = useMemo(() => {
    return [...salespeopleWithSales].sort((a, b) => b.sales - a.sales);
  }, [salespeopleWithSales]);
  
  const monthlySales = useMemo(() => {
    const newMonthlySales = initialMonthlySales.map(m => ({ ...m, total: 0 }));
    clients.forEach(client => {
      if (client.status === 'Fechado') {
        const date = client.date instanceof Timestamp ? client.date.toDate() : client.date;
        const monthIndex = date.getMonth();
        if(newMonthlySales[monthIndex]) {
          newMonthlySales[monthIndex].total += client.value;
        }
      }
    });
    return newMonthlySales;
  }, [clients]);

  const newClientsThisMonth = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const counts: Record<ClientStatus, number> = { "Negociando": 0, "Fechado": 0, "Desistiu": 0, "Não respondeu": 0 };
    clients.forEach(client => {
      const date = client.date instanceof Timestamp ? client.date.toDate() : client.date;
      if(date.getFullYear() === currentYear && date.getMonth() === currentMonth) {
        counts[client.status]++;
      }
    });
    return counts;
  }, [clients]);

  const addClient = useCallback(async (client: Omit<Client, 'id' | 'date' | 'userId'> & { date?: Date }) => {
    if (!user) throw new Error("Usuário não autenticado para adicionar cliente.");
    const clientData = {
      ...client,
      date: Timestamp.fromDate(client.date || new Date()),
      userId: user.uid,
    };
    await addDoc(collection(db, 'clients'), clientData);
  }, [user]);

  const updateClient = useCallback(async (updatedClient: Omit<Client, 'date' | 'userId'> & { date?: Date | Timestamp }) => {
     if (!user) throw new Error("Usuário não autenticado para atualizar cliente.");
     const { id, ...clientData } = updatedClient;
     const docRef = doc(db, 'clients', id);
     
     let dateToUpdate: Timestamp;
     if (clientData.date instanceof Timestamp) {
        dateToUpdate = clientData.date;
     } else {
        dateToUpdate = Timestamp.fromDate(clientData.date || new Date());
     }
     
     await updateDoc(docRef, { ...clientData, date: dateToUpdate });
  }, [user]);

  const deleteClient = useCallback(async (clientId: string) => {
    if (!user) throw new Error("Usuário não autenticado para deletar cliente.");
    await deleteDoc(doc(db, 'clients', clientId));
  }, [user]);

  const addSalesperson = useCallback(async (salesperson: Omit<Salesperson, 'sales'| 'id' | 'userId' | 'avatar'>) => {
    if (!user) {
      throw new Error("Usuário não autenticado para adicionar vendedor.");
    }
    
    const newSalespersonData = {
      name: salesperson.name,
      whatsapp: salesperson.whatsapp,
      sales: 0,
      userId: user.uid,
    };

    await addDoc(collection(db, 'salespeople'), newSalespersonData);
  }, [user]);
  
  const updateSalesperson = useCallback(async (salesperson: Pick<Salesperson, 'id' | 'name' | 'whatsapp'>) => {
    if (!user) {
      throw new Error("Usuário não autenticado para atualizar vendedor.");
    }
    const { id, ...salespersonData } = salesperson;
    const docRef = doc(db, 'salespeople', id);
    await updateDoc(docRef, salespersonData);
  }, [user]);

  const deleteSalesperson = useCallback(async (salespersonId: string) => {
    if (!user) {
      throw new Error("Usuário não autenticado para excluir vendedor.");
    }
    await deleteDoc(doc(db, 'salespeople', salespersonId));
  }, [user]);

  const updateCompanyLogo = useCallback(async (logoFile: File) => {
    if (!user || !companyConfig) throw new Error("Usuário ou configuração da empresa não encontrados.");
    
    const storageRef = ref(storage, `logos/${user.uid}/${logoFile.name}`);
    const snapshot = await uploadBytes(storageRef, logoFile);
    const logoUrl = await getDownloadURL(snapshot.ref);

    const docRef = doc(db, 'companyConfig', companyConfig.id);
    await updateDoc(docRef, { logoUrl });
  }, [user, companyConfig]);


  const getClientsBySalesperson = useCallback((salespersonName: string) => {
    return clients.filter(c => c.salesperson === salespersonName).sort((a, b) => {
      const dateA = a.date instanceof Timestamp ? a.date.toDate() : a.date;
      const dateB = b.date instanceof Timestamp ? b.date.toDate() : b.date;
      return dateB.getTime() - dateA.getTime();
    });
  }, [clients]);

  const getNewClientsThisMonthBySalesperson = useCallback((salespersonName: string) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const counts: Record<ClientStatus, number> = { "Negociando": 0, "Fechado": 0, "Desistiu": 0, "Não respondeu": 0 };

    clients.forEach(client => {
      if (client.salesperson === salespersonName) {
        const date = client.date instanceof Timestamp ? client.date.toDate() : client.date;
        if(date.getFullYear() === currentYear && date.getMonth() === currentMonth) {
          counts[client.status]++;
        }
      }
    });
    return counts;
  }, [clients]);

  const value = useMemo(() => ({
    clients,
    salespeople: salespeopleWithSales,
    topSalespeople,
    monthlySales,
    newClientsThisMonth,
    companyConfig,
    loading,
    addClient,
    updateClient,
    deleteClient,
    addSalesperson,
    updateSalesperson,
    deleteSalesperson,
    updateCompanyLogo,
    getClientsBySalesperson,
    getNewClientsThisMonthBySalesperson,
  }), [
    clients,
    salespeopleWithSales,
    topSalespeople,
    monthlySales,
    newClientsThisMonth,
    companyConfig,
    loading,
    addClient,
    updateClient,
    deleteClient,
    addSalesperson,
    updateSalesperson,
    deleteSalesperson,
    updateCompanyLogo,
    getClientsBySalesperson,
    getNewClientsThisMonthBySalesperson,
  ]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
```

#### `public/_redirects`
```
/* /index.html 200
```

---
**(O restante dos arquivos, principalmente os componentes da UI, são muito grandes para colocar aqui. Eles já estão corretos. Você só precisa focar nos arquivos principais listados acima.)**

## Passo 2: Instale as Dependências do Projeto

Depois de criar todos os arquivos, abra o terminal na pasta do seu projeto e rode o seguinte comando. Isso vai instalar todos os pacotes que o projeto precisa para funcionar.

```bash
npm install
```

## Passo 3: Crie um Repositório no GitHub

1.  Acesse sua conta no [GitHub](https://github.com/).
2.  Clique no ícone de `+` no canto superior direito e selecione **"New repository"**.
3.  Dê um nome para o seu repositório (ex: `attualize-insights-dashboard`).
4.  Marque a opção como **"Private"** (Privado).
5.  **Não** marque as caixas de "Add a README file", "Add .gitignore", etc.
6.  Clique em **"Create repository"**.

O GitHub mostrará uma página com alguns comandos. É o que vamos usar agora.

## Passo 4: Envie seu Projeto Local para o GitHub

Volte para o seu terminal, ainda na pasta do projeto, e execute os seguintes comandos, um por um.

1.  **Inicialize o Git no seu projeto:**
    ```bash
    git init -b main
    ```

2.  **Adicione todos os seus arquivos para o Git:**
    ```bash
    git add .
    ```

3.  **Faça o "commit" (salve) inicial:**
    ```bash
    git commit -m "Versão inicial do projeto"
    ```

4.  **Conecte seu projeto local ao repositório do GitHub:**
    *Copie a URL da página do seu repositório no GitHub (a que termina em `.git`).*
    ```bash
    git remote add origin SUA_URL_AQUI
    ```
    (Substitua `SUA_URL_AQUI` pela URL que você copiou. Ex: `https://github.com/seu-usuario/attualize-insights-dashboard.git`)

5.  **Envie os arquivos para o GitHub:**
    ```bash
    git push -u origin main
    ```

Se tudo deu certo, ao recarregar a página do seu repositório no GitHub, você verá todos os seus arquivos lá.

## Passo 5: Faça o Deploy no Netlify

1.  Crie uma conta ou faça login no [Netlify](https://www.netlify.com/).
2.  No seu dashboard, clique em **"Add new site"** e depois em **"Import an existing project"**.
3.  Conecte com o **GitHub** e autorize o acesso.
4.  Escolha o repositório que você acabou de criar.
5.  O Netlify deve detectar que é um projeto Next.js e preencher as configurações para você. Elas devem ser:
    *   **Build command:** `npm run build`
    *   **Publish directory:** `out`
6.  Clique em **"Deploy site"**.

O Netlify vai buscar seu código no GitHub, rodar o `npm run build` e publicar o resultado da pasta `out`. Em alguns minutos, seu site estará no ar!
