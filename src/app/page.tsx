
"use client"

import { KPICard } from "@/components/dashboard/kpi-card"
import { QuarterlyChart } from "@/components/dashboard/quarterly-chart"
import { PipelineFunnel } from "@/components/dashboard/pipeline-funnel"
import { kpiData } from "@/lib/mock-data"
import { Card } from "@/components/ui/card"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import Image from "next/image"
import { 
  Briefcase, 
  Unlock, 
  DollarSign, 
  BarChart, 
  CheckCircle2
} from "lucide-react"

export default function DashboardPage() {
  const logo = PlaceHolderImages.find(img => img.id === "refrigera-logo");
  const icon = PlaceHolderImages.find(img => img.id === "refrigera-icon");

  return (
    <div className="flex min-h-screen bg-background w-full text-foreground">
      <main className="flex-1 flex flex-col w-full">
        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Header Branding Section */}
          <div className="flex flex-col items-center justify-center gap-4 py-6">
            {icon && (
              <div className="relative h-20 w-20 mb-2">
                <Image 
                  src={icon.imageUrl} 
                  alt={icon.description} 
                  fill
                  className="object-contain"
                  data-ai-hint={icon.imageHint}
                  priority
                />
              </div>
            )}
            {logo && (
              <div className="relative h-16 w-full max-w-[300px]">
                <Image 
                  src={logo.imageUrl} 
                  alt={logo.description} 
                  fill
                  className="object-contain opacity-80"
                  data-ai-hint={logo.imageHint}
                />
              </div>
            )}
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            <KPICard 
              title="Total de Negócios" 
              value={kpiData.deals.total} 
              trend={kpiData.deals.trend}
              subtitle="vs mês anterior"
              icon={<Briefcase className="w-5 h-5" />}
            />
            <KPICard 
              title="Negócios Abertos" 
              value={kpiData.deals.open} 
              subtitle="Ativos no momento"
              icon={<Unlock className="w-5 h-5" />}
            />
            <KPICard 
              title="Receita YTD" 
              value={`R$ ${(kpiData.revenue.actual / 1000000).toFixed(2)}M`} 
              trend={kpiData.revenue.trend}
              subtitle="Realizado"
              icon={<DollarSign className="w-5 h-5" />}
            />
            <KPICard 
              title="Expectativa" 
              value={`R$ ${(kpiData.revenue.expected / 1000000).toFixed(2)}M`} 
              subtitle="Projeção total"
              icon={<BarChart className="w-5 h-5" />}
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
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">Rastreador de Negócios</h3>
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
