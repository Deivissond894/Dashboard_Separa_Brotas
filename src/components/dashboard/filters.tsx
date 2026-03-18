
"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select"
import { Filter, Calendar as CalendarIcon, Search, Eraser } from "lucide-react"

interface FiltersProps {
  filters: {
    startDate: string
    endDate: string
    orderNumber: string
    operator: string
    status: string
  }
  onFilterChange: (filters: any) => void
}

export function DashboardFilters({ filters, onFilterChange }: FiltersProps) {
  const handleClear = () => {
    onFilterChange({
      startDate: "",
      endDate: "",
      orderNumber: "",
      operator: "all",
      status: "all"
    })
  }

  const updateFilter = (key: string, value: string) => {
    onFilterChange((prev: any) => ({ ...prev, [key]: value }))
  }

  return (
    <Card className="bg-card/40 backdrop-blur-md border-white/5 shadow-2xl">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 text-primary">
            <Filter className="w-5 h-5" />
            <h2 className="text-sm font-bold uppercase tracking-widest">Filtros de Pesquisa</h2>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-white"
              onClick={handleClear}
            >
              <Eraser className="w-3 h-3 mr-1" />
              Limpar
            </Button>
            <Button size="sm" className="bg-secondary hover:bg-secondary/80 text-white text-[10px] font-black uppercase tracking-widest px-4">
              <Search className="w-3 h-3 mr-1" />
              Filtrar
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* Período - 4 colunas */}
          <div className="space-y-2 lg:col-span-4">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Período</Label>
            <div className="flex gap-2">
              <div className="relative w-full">
                <Input 
                  type="date" 
                  className="bg-white/5 border-white/10 text-xs h-10 pl-9 pr-2 appearance-none w-full" 
                  value={filters.startDate}
                  onChange={(e) => updateFilter("startDate", e.target.value)}
                />
                <CalendarIcon className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none z-10" />
              </div>
              <div className="relative w-full">
                <Input 
                  type="date" 
                  className="bg-white/5 border-white/10 text-xs h-10 pl-9 pr-2 appearance-none w-full" 
                  value={filters.endDate}
                  onChange={(e) => updateFilter("endDate", e.target.value)}
                />
                <CalendarIcon className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none z-10" />
              </div>
            </div>
          </div>

          {/* Número do Pedido - 2 colunas */}
          <div className="space-y-2 lg:col-span-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Número do Pedido</Label>
            <div className="relative w-full">
              <Input 
                placeholder="Ex: #8923" 
                className="bg-white/5 border-white/10 text-xs h-10 pl-10 w-full" 
                value={filters.orderNumber}
                onChange={(e) => updateFilter("orderNumber", e.target.value)}
              />
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground z-10" />
            </div>
          </div>

          {/* Operador - 3 colunas */}
          <div className="space-y-2 lg:col-span-3">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Operador</Label>
            <Select value={filters.operator} onValueChange={(v) => updateFilter("operator", v)}>
              <SelectTrigger className="bg-white/5 border-white/10 text-xs h-10">
                <SelectValue placeholder="Selecionar todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Operadores</SelectItem>
                <SelectItem value="JEAN">JEAN</SelectItem>
                <SelectItem value="ANDERSON">ANDERSON</SelectItem>
                <SelectItem value="FERNANDO">FERNANDO</SelectItem>
                <SelectItem value="VINICIUS">VINICIUS</SelectItem>
                <SelectItem value="KAYO">KAYO</SelectItem>
                <SelectItem value="LAILSON">LAILSON</SelectItem>
                <SelectItem value="CRISTOVÃO">CRISTOVÃO</SelectItem>
                <SelectItem value="AMILTON">AMILTON</SelectItem>
                <SelectItem value="HENRIQUE">HENRIQUE</SelectItem>
                <SelectItem value="LILIAN">LILIAN</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Status - 3 colunas */}
          <div className="space-y-2 lg:col-span-3">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground ml-1">Status do Processo</Label>
            <Select value={filters.status} onValueChange={(v) => updateFilter("status", v)}>
              <SelectTrigger className="bg-white/5 border-white/10 text-xs h-10 text-primary font-bold">
                <SelectValue placeholder="Todos os Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Status</SelectItem>
                <SelectItem value="Pendente">Pendente</SelectItem>
                <SelectItem value="Em Separação">Em Separação</SelectItem>
                <SelectItem value="Concluído">Concluído</SelectItem>
                <SelectItem value="Em Rota">Em Rota</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
