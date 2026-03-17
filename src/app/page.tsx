"use client"

import { KPICard } from "@/components/dashboard/kpi-card"
import { SalesRanking } from "@/components/dashboard/sales-ranking"
import { DashboardFilters } from "@/components/dashboard/filters"
import { kpiData } from "@/lib/mock-data"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { 
  Package, 
  PackageOpen, 
  Clock, 
  Search, 
  XCircle,
  CheckCircle
} from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background w-full text-foreground">
      <main className="flex-1 flex flex-col w-full">
        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Header & Filters Section */}
          <div className="space-y-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-3xl font-black text-white uppercase tracking-tighter">Visão Operacional</h1>
              <p className="text-muted-foreground text-sm">Gerencie pedidos e monitore o desempenho da equipe em tempo real.</p>
            </div>
            <DashboardFilters />
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard 
              title="Total de pedidos" 
              value={kpiData.deals.total} 
              trend={kpiData.deals.trend}
              subtitle="vs mês anterior"
              icon={<Package className="w-5 h-5" />}
            />
            <KPICard 
              title="PEDIDOS ATIVOS" 
              value={kpiData.deals.open} 
              subtitle="Ativos no momento"
              icon={<PackageOpen className="w-5 h-5" />}
            />
            <KPICard 
              title="Tempo médio de separação" 
              value="42 min" 
              trend={-5.2}
              subtitle="vs semana passada"
              icon={<Clock className="w-5 h-5" />}
            />
            <KPICard 
              title="Pedidos Não Encontrados VS Encontrados" 
              value={
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <XCircle className="w-4 h-4 text-destructive" />
                    <span className="text-destructive">122</span>
                  </div>
                  <span className="text-muted-foreground font-light">/</span>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4 text-secondary" />
                    <span className="text-secondary">2</span>
                  </div>
                </div>
              } 
              subtitle="Pedidos que foram encontrados após ter indicado como não encontrado"
              icon={<Search className="w-5 h-5" />}
            />
          </div>

          {/* Ranking Section */}
          <div className="w-full">
            <SalesRanking />
          </div>

          {/* Recent Orders Section */}
          <Card className="shadow-xl border border-white/10">
            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h3 className="text-xl font-bold text-white uppercase tracking-tight">Rastreador de Pedidos</h3>
                <div className="flex items-center gap-2 max-w-sm w-full">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Buscar pedido ou operador..." 
                      className="pl-9 bg-white/5 border-white/10 h-10 text-xs"
                    />
                  </div>
                  <Button className="bg-secondary hover:bg-secondary/80 text-white font-black text-[10px] uppercase tracking-widest h-10 px-6">
                    Procurar
                  </Button>
                </div>
              </div>
              <div className="relative z-10">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground text-[10px] uppercase tracking-wider">
                      <th className="pb-4 font-semibold">PEDIDOS</th>
                      <th className="pb-4 font-semibold">OPERADORES</th>
                      <th className="pb-4 font-semibold">DATA E HORA</th>
                      <th className="pb-4 font-semibold text-right">STATUS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      { id: "#8923", operator: "Carla Ferreira", datetime: "22/05/2024 14:30", status: "Em Separação" },
                      { id: "#8924", operator: "Alex Morgan", datetime: "22/05/2024 14:45", status: "Concluído" },
                      { id: "#8925", operator: "Gustavo Gomes", datetime: "22/05/2024 15:00", status: "Pendente" },
                      { id: "#8926", operator: "Felipe Gonçalves", datetime: "22/05/2024 15:15", status: "Em Rota" },
                    ].map((order, idx) => (
                      <tr key={idx} className="group hover:bg-white/5 transition-colors cursor-pointer">
                        <td className="py-4 font-bold text-sm text-primary">{order.id}</td>
                        <td className="py-4 text-sm font-medium text-white">{order.operator}</td>
                        <td className="py-4 text-sm text-muted-foreground">{order.datetime}</td>
                        <td className="py-4 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          {order.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
