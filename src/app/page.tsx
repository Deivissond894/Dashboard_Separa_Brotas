
"use client"

import { useMemo } from "react"
import { KPICard } from "@/components/dashboard/kpi-card"
import { SalesRanking } from "@/components/dashboard/sales-ranking"
import { DashboardFilters } from "@/components/dashboard/filters"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useCollection, useFirestore } from "@/firebase"
import { collection, query, orderBy, limit } from "firebase/firestore"
import { 
  Package, 
  PackageOpen, 
  Clock, 
  Search, 
  XCircle,
  Loader2
} from "lucide-react"

export default function DashboardPage() {
  const db = useFirestore()

  // Referências para coleções reais
  const pedidosAtivosRef = useMemo(() => db ? collection(db, "pedidosAtivos") : null, [db])
  const pedidosConfirmadosRef = useMemo(() => db ? collection(db, "pedidosConfirmados") : null, [db])
  const materiaisNaoEncontradosRef = useMemo(() => db ? collection(db, "materiaisNaoEncontrados") : null, [db])
  
  // Consulta para a tabela (últimos 10 registros do relatório)
  const relatorioPedidosRef = useMemo(() => {
    if (!db) return null
    return query(collection(db, "relatorioPedidos"), orderBy("dataHora", "desc"), limit(10))
  }, [db])

  // Hooks de dados em tempo real
  const { data: pedidosAtivos, loading: loadingAtivos } = useCollection(pedidosAtivosRef)
  const { data: pedidosConfirmados, loading: loadingConfirmados } = useCollection(pedidosConfirmadosRef)
  const { data: relatorioPedidos, loading: loadingRelatorio } = useCollection(relatorioPedidosRef)
  const { data: materiaisNaoEncontrados, loading: loadingMateriais } = useCollection(materiaisNaoEncontradosRef)

  // Cálculos baseados no número de documentos nas coleções
  const totalPedidosCount = pedidosConfirmados?.length || 0
  const pedidosAtivosCount = pedidosAtivos?.length || 0
  const materiaisNaoEncontradosCount = materiaisNaoEncontrados?.length || 0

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
              value={loadingConfirmados ? <Loader2 className="animate-spin h-6 w-6" /> : totalPedidosCount} 
              subtitle="Concluídos"
              icon={<Package className="w-5 h-5" />}
            />
            <KPICard 
              title="PEDIDOS ATIVOS" 
              value={loadingAtivos ? <Loader2 className="animate-spin h-6 w-6" /> : pedidosAtivosCount} 
              subtitle="Em processamento"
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
              title="Materiais Não Encontrados" 
              value={
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <XCircle className="w-4 h-4 text-destructive" />
                    <span className="text-destructive">{loadingMateriais ? "..." : materiaisNaoEncontradosCount}</span>
                  </div>
                </div>
              } 
              subtitle="Pendências de estoque"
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
                    {loadingRelatorio ? (
                      <tr>
                        <td colSpan={4} className="py-8 text-center">
                          <Loader2 className="animate-spin h-8 w-8 mx-auto text-primary" />
                        </td>
                      </tr>
                    ) : relatorioPedidos?.map((order: any, idx) => (
                      <tr key={order.id || idx} className="group hover:bg-white/5 transition-colors cursor-pointer">
                        <td className="py-4 font-bold text-sm text-primary">{order.id || "N/A"}</td>
                        <td className="py-4 text-sm font-medium text-white">{order.operador || "S/O"}</td>
                        <td className="py-4 text-sm text-muted-foreground">
                          {order.dataHora ? new Date(order.dataHora).toLocaleString('pt-BR') : "---"}
                        </td>
                        <td className="py-4 text-right">
                          <span className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 text-muted-foreground uppercase tracking-widest">
                            {order.status || "Pendente"}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {!loadingRelatorio && relatorioPedidos?.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-muted-foreground">Nenhum pedido encontrado.</td>
                      </tr>
                    )}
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
