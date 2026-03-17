"use client"

import { KPICard } from "@/components/dashboard/kpi-card"
import { QuarterlyChart } from "@/components/dashboard/quarterly-chart"
import { PipelineFunnel } from "@/components/dashboard/pipeline-funnel"
import { kpiData } from "@/lib/mock-data"
import { 
  Briefcase, 
  Unlock, 
  DollarSign, 
  BarChart, 
  CheckCircle2,
  Snowflake
} from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-background w-full">
      <main className="flex-1 flex flex-col w-full">
        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Welcome Header with Brand Colors */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg">
                <Snowflake className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-primary">Overview Metrics</h1>
                <p className="text-muted-foreground mt-1">Real-time performance summary for the cooling systems division.</p>
              </div>
            </div>
          </div>

          {/* KPI Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            <KPICard 
              title="No of Deals" 
              value={kpiData.deals.total} 
              trend={kpiData.deals.trend}
              subtitle="vs last month"
              icon={<Briefcase className="w-5 h-5" />}
            />
            <KPICard 
              title="Open Deals" 
              value={kpiData.deals.open} 
              subtitle="Current active deals"
              icon={<Unlock className="w-5 h-5" />}
            />
            <KPICard 
              title="Revenue" 
              value={`$${(kpiData.revenue.actual / 1000000).toFixed(2)}M`} 
              trend={kpiData.revenue.trend}
              subtitle="YTD actual revenue"
              icon={<DollarSign className="w-5 h-5" />}
            />
            <KPICard 
              title="Expected" 
              value={`$${(kpiData.revenue.expected / 1000000).toFixed(2)}M`} 
              subtitle="Forecasted total"
              icon={<BarChart className="w-5 h-5" />}
            />
            <KPICard 
              title="Win %" 
              value={`${kpiData.winRate.percentage}%`} 
              trend={kpiData.winRate.trend}
              subtitle="Conversion rate"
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
          <div className="bg-white border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-primary">Live Deal Tracker</h3>
              <p className="text-xs font-bold text-secondary uppercase tracking-widest cursor-pointer hover:underline">View All Reports</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border text-muted-foreground text-xs uppercase tracking-wider">
                    <th className="pb-4 font-semibold">Client Name</th>
                    <th className="pb-4 font-semibold">Deal Value</th>
                    <th className="pb-4 font-semibold">Stage</th>
                    <th className="pb-4 font-semibold">Probability</th>
                    <th className="pb-4 font-semibold text-right">Owner</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { client: "Global Tech Inc.", value: "$240k", stage: "Negotiation", prob: "75%", owner: "AM" },
                    { client: "Starlight Systems", value: "$120k", stage: "Proposal", prob: "40%", owner: "JD" },
                    { client: "Vertex Media", value: "$45k", stage: "Closed Won", prob: "100%", owner: "AM" },
                    { client: "Cloud Nine Co.", value: "$850k", stage: "Qualified", prob: "20%", owner: "KL" },
                  ].map((deal, idx) => (
                    <tr key={idx} className="group hover:bg-muted/50 transition-colors cursor-pointer">
                      <td className="py-4 font-medium text-sm">{deal.client}</td>
                      <td className="py-4 text-sm font-semibold text-primary">{deal.value}</td>
                      <td className="py-4">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary/10 text-secondary font-bold uppercase">
                          {deal.stage}
                        </span>
                      </td>
                      <td className="py-4 text-sm text-muted-foreground">{deal.prob}</td>
                      <td className="py-4 text-right">
                        <div className="w-7 h-7 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-[10px] font-bold text-primary ml-auto group-hover:bg-accent group-hover:text-primary transition-colors">
                          {deal.owner}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}