"use client"

import { KPICard } from "@/components/dashboard/kpi-card"
import { QuarterlyChart } from "@/components/dashboard/quarterly-chart"
import { PipelineFunnel } from "@/components/dashboard/pipeline-funnel"
import { kpiData } from "@/lib/mock-data"
import { Card } from "@/components/ui/card"
import { 
  Briefcase, 
  Unlock, 
  Clock, 
  Search, 
  CheckCircle2,
  XCircle,
  CheckCircle
} from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background w-full text-foreground">
      <main className="flex-1 flex flex-col w-full">
        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* KPI Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            <KPICard 
              title="Total de pedidos" 
              value={kpiData.deals.total} 
              trend={kpiData.deals.trend}
              subtitle="vs mês anterior"
              icon={<Briefcase className="w-5 h-5" />}
            />
            <KPICard 
              title="PEDIDOS ATIVOS" 
              value={kpiData.deals.open} 
              subtitle="Ativos no momento"
              icon={<Unlock className="w-5 h-5" />}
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
            <KPICard 
              title="Taxa de Conversão" 
              value={`${kpiData.winRate.percentage}%`} 
              trend={kpiData.winRate.trend}
              subtitle="Eficiência"
              icon={<CheckCircle2 className="w-5 h-5" />}
            />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            <div className="xl:col-span-2">
              <QuarterlyChart />
            </div>
            <div className="xl:col-span-1">
              <PipelineFunnel />
            </div>
          </div>

          {/* Recent Deals Section */}
          <Card className="p-6 shadow-xl border-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">Rastreador de Pedidos</h3>
              <p className="text-xs font-bold text-primary uppercase tracking-widest cursor-pointer hover:underline">Ver Relatórios Completos</p>
            </div>
            <div className="overflow-x-auto relative z-10">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border text-muted-foreground text-xs uppercase tracking-wider">
                    <th className="pb-4 font-semibold">Cliente</th>
                    <th className="pb-4 font-semibold">Valor</th>
                    <th className="pb-4 font-semibold">Estágio</th>
                    <th className="pb-4 font-semibold">Probabilidade</th>
                    <th className="pb-4 font-semibold text-right">Responsável</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { client: "Indústrias Alimento S.A.", value: "R$ 240k", stage: "Negociação", prob: "75%", owner: "AM" },
                    { client: "Sistemas Estrela", value: "R$ 120k", stage: "Proposta", prob: "40%", owner: "JD" },
                    { client: "Mídia Vertex", value: "R$ 45k", stage: "Fechado", prob: "100%", owner: "AM" },
                    { client: "Logística Nuvem", value: "R$ 850k", stage: "Qualificado", prob: "20%", owner: "KL" },
                  ].map((deal, idx) => (
                    <tr key={idx} className="group hover:bg-white/5 transition-colors cursor-pointer">
                      <td className="py-4 font-medium text-sm text-white">{deal.client}</td>
                      <td className="py-4 text-sm font-semibold text-primary">{deal.value}</td>
                      <td className="py-4">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/20 text-secondary font-bold uppercase">
                          {deal.stage}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-muted-foreground">{deal.prob}</td>
                      <td className="py-4 text-right">
                        <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-[10px] font-bold text-primary ml-auto group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          {deal.owner}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
