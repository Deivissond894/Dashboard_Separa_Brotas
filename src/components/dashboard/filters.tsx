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
import { Checkbox } from "@/components/ui/checkbox"
import { Search, Filter, Calendar as CalendarIcon, Eraser } from "lucide-react"

export function DashboardFilters() {
  return (
    <Card className="bg-card/40 backdrop-blur-md border-white/5 shadow-2xl">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-6 text-primary">
          <Filter className="w-5 h-5" />
          <h2 className="text-sm font-bold uppercase tracking-widest">Filtros de Pesquisa</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Datas */}
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground">Período de Entrega</Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input type="date" className="bg-white/5 border-white/10 text-xs h-9 pl-8" />
                <CalendarIcon className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              </div>
              <div className="relative flex-1">
                <Input type="date" className="bg-white/5 border-white/10 text-xs h-9 pl-8" />
                <CalendarIcon className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
          </div>

          {/* Identificadores */}
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground">Pedido / Carga</Label>
            <div className="flex gap-2">
              <Input placeholder="Nº Pedido" className="bg-white/5 border-white/10 text-xs h-9" />
              <Input placeholder="Nº Carga" className="bg-white/5 border-white/10 text-xs h-9" />
            </div>
          </div>

          {/* Operador */}
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground">Operador / Vendedor</Label>
            <Select>
              <SelectTrigger className="bg-white/5 border-white/10 text-xs h-9">
                <SelectValue placeholder="Selecionar todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Operadores</SelectItem>
                <SelectItem value="carla">Carla Ferreira</SelectItem>
                <SelectItem value="alex">Alex Morgan</SelectItem>
                <SelectItem value="gustavo">Gustavo Gomes</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground">Status do Processo</Label>
            <Select>
              <SelectTrigger className="bg-white/5 border-white/10 text-xs h-9 text-primary font-bold">
                <SelectValue placeholder="Todos os Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os Status</SelectItem>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="separating">Em Separação</SelectItem>
                <SelectItem value="completed">Concluído</SelectItem>
                <SelectItem value="route">Em Rota</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Linha Inferior: Filtros de Texto e Checkboxes */}
        <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-4 space-y-2">
            <Label className="text-[10px] uppercase font-bold text-muted-foreground">Cliente / Produto / Observação</Label>
            <div className="relative">
              <Input placeholder="Pesquisar por nome, código ou descrição..." className="bg-white/5 border-white/10 text-xs h-9 pl-9" />
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 h-9 items-center">
            <div className="flex items-center space-x-2">
              <Checkbox id="obs" className="border-white/20 data-[state=checked]:bg-primary" />
              <label htmlFor="obs" className="text-[10px] uppercase font-bold text-muted-foreground cursor-pointer">Exibir Observações</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="stock" className="border-white/20 data-[state=checked]:bg-primary" />
              <label htmlFor="stock" className="text-[10px] uppercase font-bold text-muted-foreground cursor-pointer">Apenas com Estoque</label>
            </div>
          </div>

          <div className="lg:col-span-3 flex gap-2">
            <Button variant="outline" className="flex-1 border-white/10 hover:bg-white/5 h-9 text-xs font-bold uppercase tracking-widest">
              <Eraser className="w-3.5 h-3.5 mr-2" />
              Limpar
            </Button>
            <Button className="flex-1 bg-secondary hover:bg-secondary/80 text-white h-9 text-xs font-black uppercase tracking-widest shadow-lg shadow-secondary/20">
              <Search className="w-3.5 h-3.5 mr-2" />
              Pesquisar
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
