
"use client"

import { useState } from "react"
import { KPICard } from "@/components/dashboard/kpi-card"
import { SalesRanking } from "@/components/dashboard/sales-ranking"
import { DashboardFilters } from "@/components/dashboard/filters"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase"
import { 
  collection, 
  query, 
  limit, 
  where, 
  QueryConstraint,
  orderBy
} from "firebase/firestore"
import { 
  Package, 
  PackageOpen, 
  Clock, 
  Search, 
  XCircle,
  Loader2
} from "lucide-react"
import { firebaseConfig } from "@/firebase/config"

export default function DashboardPage() {
  const db = useFirestore()

  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    orderNumber: "",
    operator: "all",
    status: "all"
  })

  const formatTableDate = (val: any) => {
    if (val === undefined || val === null) return <span className="italic text-muted-foreground/40">--</span>

    try {
      if (val && typeof val === 'object' && 'toDate' in val && typeof val.toDate === 'function') {
        return val.toDate().toLocaleString('pt-BR')
      }
      
      if (val && typeof val === 'object' && 'seconds' in val) {
        return new Date(val.seconds * 1000).toLocaleString('pt-BR')
      }

      if (typeof val === 'number') {
        const date = val < 10000000000 ? new Date(val * 1000) : new Date(val)
        return date.toLocaleString('pt-BR')
      }

      const date = new Date(val)
      if (!isNaN(date.getTime())) {
        return date.toLocaleString('pt-BR')
      }

      return val.toString()
    } catch (e) {
      return "--"
    }
  }

  // Consulta para pedidos ativos (KPI)
  const pedidosAtivosQuery = useMemoFirebase(() => {
    if (!db) return null
    return query(collection(db, "pedidosAtivos"))
  }, [db])

  // Consulta para materiais faltantes (KPI)
  const materiaisNaoEncontradosQuery = useMemoFirebase(() => {
    if (!db) return null
    return query(collection(db, "materiaisNaoEncontrados"))
  }, [db])
  
  // Consulta principal do rastreador com todos os filtros aplicados
  const trackerQuery = useMemoFirebase(() => {
    if (!db) return null
    const constraints: QueryConstraint[] = []
    
    // Filtro por Operador
    if (filters.operator !== "all") {
      constraints.push(where("operador", "==", filters.operator))
    }
    
    // Filtro por Número do Pedido (Campo "Pedido" com P maiúsculo)
    if (filters.orderNumber) {
      constraints.push(where("Pedido", "==", filters.orderNumber))
    }

    // Filtro por Status (Campo "tipo")
    if (filters.status !== "all") {
      constraints.push(where("tipo", "==", filters.status))
    }

    // Filtro por Data Inicial
    if (filters.startDate) {
      const start = new Date(filters.startDate).getTime()
      constraints.push(where("data", ">=", start))
    }

    // Filtro por Data Final
    if (filters.endDate) {
      const end = new Date(filters.endDate + "T23:59:59").getTime()
      constraints.push(where("data", "<=", end))
    }

    return query(
      collection(db, "relatorioPedidos"), 
      ...constraints,
      limit(100)
    )
  }, [db, filters.operator, filters.orderNumber, filters.status, filters.startDate, filters.endDate])

  const { data: pedidosAtivos, isLoading: loadingAtivos } = useCollection(pedidosAtivosQuery)
  const { data: trackerData, isLoading: loadingTracker } = useCollection(trackerQuery)
  const { data: materiaisNaoEncontrados, isLoading: loadingMateriais } = useCollection(materiaisNaoEncontradosQuery)

  // O total de pedidos agora reflete o que foi retornado pela query filtrada
  const totalPedidosCount = trackerData?.length || 0
  const pedidosAtivosCount = pedidosAtivos?.length || 0
  const materiaisNaoEncontradosCount = materiaisNaoEncontrados?.length || 0

  return (
    <div className="flex min-h-screen bg-background w-full text-foreground">
      <main className="flex-1 flex flex-col w-full">
        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Header e ID do Projeto */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-black text-white uppercase tracking-tighter">Painel Refrigera</h1>
                <p className="text-muted-foreground text-[10px] font-bold tracking-widest opacity-50 uppercase">
                  Conectado ao Banco: <span className="text-primary">{firebaseConfig.projectId}</span>
                </p>
              </div>
            </div>
            <DashboardFilters filters={filters} onFilterChange={setFilters} />
          </div>

          {/* Cards de KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard 
              title="Total de pedidos" 
              value={loadingTracker ? <Loader2 className="animate-spin h-6 w-6" /> : totalPedidosCount} 
              subtitle={filters.orderNumber || filters.operator !== 'all' ? "Filtrado" : "Total geral"}
              icon={<Package className="w-5 h-5" />}
            />
            <KPICard 
              title="PEDIDOS ATIVOS" 
              value={loadingAtivos ? <Loader2 className="animate-spin h-6 w-6" /> : pedidosAtivosCount} 
              subtitle="Em processamento"
              icon={<PackageOpen className="w-5 h-5" />}
            />
            <KPICard 
              title="Tempo médio" 
              value="--" 
              subtitle="Aguardando dados"
              icon={<Clock className="w-5 h-5" />}
            />
            <KPICard 
              title="Não Encontrados" 
              value={loadingMateriais ? "..." : materiaisNaoEncontradosCount} 
              subtitle="Faltas no estoque"
              icon={<XCircle className="w-5 h-5 text-destructive" />}
            />
          </div>

          {/* Ranking de Operadores */}
          <div className="w-full">
            <SalesRanking />
          </div>

          {/* Tabela de Rastreio */}
          <Card className="shadow-xl border border-white/10">
            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h3 className="text-xl font-bold text-white uppercase tracking-tight">Rastreador de Pedidos</h3>
                <div className="flex items-center gap-2 max-w-sm w-full">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Número do pedido (Ex: 1234)..." 
                      className="pl-9 bg-white/5 border-white/10 h-10 text-xs"
                      value={filters.orderNumber}
                      onChange={(e) => setFilters(prev => ({ ...prev, orderNumber: e.target.value }))}
                    />
                  </div>
                  <Button className="bg-secondary hover:bg-secondary/80 text-white font-black text-[10px] uppercase tracking-widest h-10 px-6">
                    Buscar
                  </Button>
                </div>
              </div>
              
              <div className="relative z-10 overflow-x-auto">
                <table className="w-full text-left min-w-[600px]">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground text-[10px] uppercase tracking-wider">
                      <th className="pb-4 font-semibold">PEDIDO</th>
                      <th className="pb-4 font-semibold">OPERADOR</th>
                      <th className="pb-4 font-semibold">DATA E HORA</th>
                      <th className="pb-4 font-semibold text-right">TIPO</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {loadingTracker ? (
                      <tr>
                        <td colSpan={4} className="py-8 text-center">
                          <Loader2 className="animate-spin h-8 w-8 mx-auto text-primary" />
                        </td>
                      </tr>
                    ) : trackerData?.map((order: any, idx) => (
                      <tr key={order.id || idx} className="group hover:bg-white/5 transition-colors cursor-pointer">
                        <td className="py-4 font-bold text-sm text-primary">
                          {order.Pedido || "--"}
                        </td>
                        <td className="py-4 text-sm font-medium text-white">{order.operador || "S/O"}</td>
                        <td className="py-4 text-sm text-muted-foreground">
                          {formatTableDate(order.data)}
                        </td>
                        <td className="py-4 text-right">
                          <span className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 text-muted-foreground uppercase tracking-widest">
                            {order.tipo || "Geral"}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {!loadingTracker && trackerData?.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-12 text-center text-muted-foreground">
                          <div className="flex flex-col items-center gap-2">
                            <Search className="h-8 w-8 opacity-20" />
                            <p className="text-sm">Nenhum pedido encontrado com os filtros atuais.</p>
                            <p className="text-[10px] uppercase tracking-widest opacity-50">Coleção: relatorioPedidos</p>
                          </div>
                        </td>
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
