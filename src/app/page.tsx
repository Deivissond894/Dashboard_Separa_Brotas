
"use client"

import { useState, useMemo } from "react"
import { KPICard } from "@/components/dashboard/kpi-card"
import { SalesRanking } from "@/components/dashboard/sales-ranking"
import { DashboardFilters } from "@/components/dashboard/filters"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useCollection, useFirestore } from "@/firebase"
import { 
  collection, 
  query, 
  orderBy, 
  limit, 
  where, 
  QueryConstraint, 
  Timestamp,
  addDoc,
  serverTimestamp 
} from "firebase/firestore"
import { 
  Package, 
  PackageOpen, 
  Clock, 
  Search, 
  XCircle,
  Loader2,
  Plus
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function DashboardPage() {
  const db = useFirestore()

  // Estado centralizado dos filtros
  const [filters, setFilters] = useState({
    startDate: "",
    endDate: "",
    orderNumber: "",
    operator: "all",
    status: "all"
  })

  // Função para formatar a data vinda do Firebase (aceita String, Date ou Timestamp)
  const formatTableDate = (dataHora: any) => {
    if (!dataHora) return <span className="italic text-muted-foreground/40">Data não informada</span>

    try {
      // Caso seja o formato nativo do Firebase (Timestamp)
      if (dataHora instanceof Timestamp) {
        return dataHora.toDate().toLocaleString('pt-BR')
      }
      
      // Caso seja um objeto com segundos (formato JSON do Firestore)
      if (dataHora && typeof dataHora === 'object' && 'seconds' in dataHora) {
        return new Date(dataHora.seconds * 1000).toLocaleString('pt-BR')
      }

      // Caso seja uma string ISO
      const date = new Date(dataHora)
      if (!isNaN(date.getTime())) {
        return date.toLocaleString('pt-BR')
      }

      return <span className="text-destructive/60">Formato inválido</span>
    } catch (e) {
      return <span className="text-destructive/60">Erro ao ler data</span>
    }
  }

  // Função para criar um pedido de teste usando o horário automático do servidor
  const handleSimulateNewOrder = async () => {
    if (!db) return
    
    try {
      // O serverTimestamp() diz ao Firebase: "grave a hora que esse documento chegar aí"
      await addDoc(collection(db, "pedidosAtivos"), {
        operador: "JEAN",
        status: "Pendente",
        dataHora: serverTimestamp(), // Data automática do servidor
        id: `#${Math.floor(1000 + Math.random() * 9000)}`
      })
      
      toast({
        title: "Pedido Simulado",
        description: "O Firebase gravou o horário exato da chegada automaticamente.",
      })
    } catch (error) {
      console.error("Erro ao criar pedido:", error)
    }
  }

  // Função auxiliar para construir constraints de query baseadas nos filtros
  const getQueryConstraints = (baseConstraints: QueryConstraint[] = []) => {
    const constraints = [...baseConstraints]
    
    if (filters.operator !== "all") {
      constraints.push(where("operador", "==", filters.operator))
    }
    
    if (filters.status !== "all") {
      constraints.push(where("status", "==", filters.status))
    }

    if (filters.startDate) {
      constraints.push(where("dataHora", ">=", filters.startDate))
    }

    if (filters.endDate) {
      constraints.push(where("dataHora", "<=", filters.endDate + "T23:59:59"))
    }

    if (filters.orderNumber) {
      constraints.push(where("id", "==", filters.orderNumber))
    }

    return constraints
  }

  // Queries Memorizadas
  const pedidosAtivosQuery = useMemo(() => {
    if (!db) return null
    const constraints = getQueryConstraints([])
    return query(collection(db, "pedidosAtivos"), ...constraints)
  }, [db, filters])

  const pedidosConfirmadosQuery = useMemo(() => {
    if (!db) return null
    const constraints = getQueryConstraints([])
    return query(collection(db, "pedidosConfirmados"), ...constraints)
  }, [db, filters])

  const materiaisNaoEncontradosQuery = useMemo(() => {
    if (!db) return null
    const constraints = getQueryConstraints([])
    return query(collection(db, "materiaisNaoEncontrados"), ...constraints)
  }, [db, filters])
  
  const relatorioPedidosQuery = useMemo(() => {
    if (!db) return null
    const hasAnyFilter = filters.startDate || filters.endDate || filters.operator !== "all" || filters.status !== "all" || filters.orderNumber
    const constraints = getQueryConstraints([])
    return query(collection(db, "relatorioPedidos"), ...constraints, limit(50))
  }, [db, filters])

  // Hooks de dados
  const { data: pedidosAtivos, loading: loadingAtivos } = useCollection(pedidosAtivosQuery)
  const { data: pedidosConfirmados, loading: loadingConfirmados } = useCollection(pedidosConfirmadosQuery)
  const { data: relatorioPedidos, loading: loadingRelatorio } = useCollection(relatorioPedidosQuery)
  const { data: materiaisNaoEncontrados, loading: loadingMateriais } = useCollection(materiaisNaoEncontradosQuery)

  // Contagens
  const totalPedidosCount = pedidosConfirmados?.length || 0
  const pedidosAtivosCount = pedidosAtivos?.length || 0
  const materiaisNaoEncontradosCount = materiaisNaoEncontrados?.length || 0

  return (
    <div className="flex min-h-screen bg-background w-full text-foreground">
      <main className="flex-1 flex flex-col w-full">
        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-black text-white uppercase tracking-tighter">Visão Operacional</h1>
                <p className="text-muted-foreground text-sm">Gerencie pedidos e monitore o desempenho da equipe em tempo real.</p>
              </div>
              <Button 
                onClick={handleSimulateNewOrder}
                className="bg-primary text-primary-foreground font-black text-xs uppercase tracking-widest px-6"
              >
                <Plus className="w-4 h-4 mr-2" />
                Simular Pedido
              </Button>
            </div>
            <DashboardFilters filters={filters} onFilterChange={setFilters} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard 
              title="Total de pedidos" 
              value={loadingConfirmados ? <Loader2 className="animate-spin h-6 w-6" /> : totalPedidosCount} 
              subtitle="Confirmados"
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
              value="42 min" 
              trend={-5.2}
              subtitle="Geral da equipe"
              icon={<Clock className="w-5 h-5" />}
            />
            <KPICard 
              title="Não Encontrados" 
              value={loadingMateriais ? "..." : materiaisNaoEncontradosCount} 
              subtitle="Faltas no estoque"
              icon={<XCircle className="w-5 h-5 text-destructive" />}
            />
          </div>

          <div className="w-full">
            <SalesRanking />
          </div>

          <Card className="shadow-xl border border-white/10">
            <div className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h3 className="text-xl font-bold text-white uppercase tracking-tight">Rastreador de Pedidos</h3>
                <div className="flex items-center gap-2 max-w-sm w-full">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Buscar ID exato..." 
                      className="pl-9 bg-white/5 border-white/10 h-10 text-xs"
                      value={filters.orderNumber}
                      onChange={(e) => setFilters(prev => ({ ...prev, orderNumber: e.target.value }))}
                    />
                  </div>
                  <Button className="bg-secondary hover:bg-secondary/80 text-white font-black text-[10px] uppercase tracking-widest h-10 px-6">
                    Procurar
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
                          {formatTableDate(order.dataHora)}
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
