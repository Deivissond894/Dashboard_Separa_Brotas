
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Trophy, Award, Loader2, Users, Medal } from "lucide-react"
import { cn } from "@/lib/utils"
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy } from "firebase/firestore"
import { Skeleton } from "@/components/ui/skeleton"

export function SalesRanking() {
  const db = useFirestore()
  
  const rankingRef = useMemoFirebase(() => {
    if (!db) return null
    return query(collection(db, "ranking"), orderBy("rank", "asc"))
  }, [db])

  const { data: sellers, isLoading: loading } = useCollection(rankingRef)

  if (loading) {
    return (
      <Card className="bg-card/40 border-white/5">
        <CardHeader>
          <Skeleton className="h-8 w-64 bg-white/5" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-center gap-4 h-64 items-end">
            <Skeleton className="h-32 w-24 bg-white/5 rounded-t-xl" />
            <Skeleton className="h-48 w-24 bg-white/5 rounded-t-xl" />
            <Skeleton className="h-24 w-24 bg-white/5 rounded-t-xl" />
          </div>
          <Skeleton className="h-32 w-full bg-white/5" />
        </CardContent>
      </Card>
    )
  }

  const displaySellers = sellers && sellers.length > 0 ? sellers : []

  if (displaySellers.length === 0) {
    return (
      <Card className="bg-card/30 backdrop-blur-md border-white/5 shadow-2xl overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
        <CardContent className="p-16 flex flex-col items-center justify-center text-center gap-6 relative z-10">
          <div className="relative">
            <Users className="w-16 h-16 text-primary/20 animate-pulse" />
            <Trophy className="w-8 h-8 text-primary/10 absolute -top-2 -right-2 rotate-12" />
          </div>
          <div className="space-y-2 max-w-sm">
            <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Ranking de Operadores</h3>
            <p className="text-sm text-muted-foreground font-medium leading-relaxed">
              O pódio está vazio. Alimente a coleção <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-xs">ranking</code> no Firestore para visualizar a performance da equipe.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Pódio: 2º, 1º, 3º
  const topThree = [
    displaySellers.find(s => s.rank === 2),
    displaySellers.find(s => s.rank === 1),
    displaySellers.find(s => s.rank === 3),
  ].filter(Boolean)

  const rest = displaySellers.filter(s => s.rank > 3)

  return (
    <Card className="bg-card/40 backdrop-blur-md border-white/5 shadow-2xl flex flex-col overflow-hidden">
      <CardHeader className="border-b border-white/5 bg-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Medal className="w-5 h-5 text-primary" />
          </div>
          <CardTitle className="text-xl font-black uppercase tracking-tighter text-white">Ranking de Produtividade</CardTitle>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch p-8">
        {/* Podium Section */}
        <div className="lg:col-span-5 flex items-end justify-center gap-3 pt-10">
          {topThree.map((seller: any, idx) => {
            if (!seller) return null;
            const isFirst = seller.rank === 1
            const isSecond = seller.rank === 2
            
            return (
              <div key={seller.id || idx} className="flex flex-col items-center flex-1 max-w-[140px] group">
                <div className="relative mb-6">
                  <Avatar className={cn(
                    "border-4 transition-all duration-700",
                    isFirst ? "w-24 h-24 sm:w-32 sm:h-32 border-primary scale-110 shadow-[0_0_50px_rgba(255,204,0,0.3)]" : 
                    isSecond ? "w-16 h-16 sm:w-24 sm:h-24 border-secondary" : 
                    "w-14 h-14 sm:w-20 sm:h-20 border-accent/50"
                  )}>
                    <AvatarFallback className={cn(
                      "bg-white/5 text-white font-black",
                      isFirst ? "text-4xl sm:text-6xl" : "text-2xl sm:text-4xl"
                    )}>
                      {seller.name?.charAt(0).toUpperCase() || "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div className={cn(
                    "absolute -bottom-2 -right-1 w-6 h-6 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-black text-white shadow-2xl border-2 border-background z-20",
                    isFirst ? "bg-primary text-background" : 
                    isSecond ? "bg-secondary" : 
                    "bg-accent"
                  )}>
                    {seller.rank}º
                  </div>
                </div>
                
                <div className="text-center space-y-1 mb-4">
                  <p className={cn(
                    "font-black text-white leading-none whitespace-nowrap uppercase tracking-tighter",
                    isFirst ? "text-lg sm:text-xl" : "text-sm sm:text-base"
                  )}>{seller.value || "--"}</p>
                  <p className="text-[10px] sm:text-[11px] text-muted-foreground font-bold uppercase tracking-widest truncate max-w-[100px] mx-auto">
                    {seller.name}
                  </p>
                </div>

                <div className={cn(
                  "w-full rounded-t-3xl flex flex-col items-center justify-start pt-6 px-2 relative overflow-hidden transition-all duration-700",
                  isFirst ? "h-48 sm:h-64 bg-primary/10 border-t-4 border-primary shadow-[inset_0_20px_60px_rgba(255,204,0,0.05)]" : 
                  isSecond ? "h-32 sm:h-44 bg-white/5 border-t-2 border-white/10" : 
                  "h-24 sm:h-32 bg-white/5 border-t-2 border-white/10"
                )}>
                  {isFirst ? (
                    <Trophy className="w-10 h-10 sm:w-16 h-16 text-primary animate-bounce" />
                  ) : (
                    <Award className="w-6 h-6 sm:w-10 h-10 text-muted-foreground/30" />
                  )}
                  {isFirst && (
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Table Section */}
        <div className="lg:col-span-7 flex flex-col pt-4">
          <div className="rounded-2xl border border-white/5 bg-black/20 backdrop-blur-sm overflow-hidden flex-1 shadow-inner">
            <table className="w-full text-left border-collapse">
              <thead className="bg-white/5 text-[10px] sm:text-[11px] uppercase font-black tracking-widest text-muted-foreground border-b border-white/5">
                <tr>
                  <th className="px-6 py-5 w-20">POS</th>
                  <th className="px-6 py-5">OPERADOR</th>
                  <th className="px-6 py-5 text-right">TEMPO MÉDIO</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {rest.map((seller: any) => (
                  <tr key={seller.id || seller.rank} className="hover:bg-white/5 transition-all duration-300 group">
                    <td className="px-6 py-4">
                      <span className="text-sm font-black text-muted-foreground/40 group-hover:text-white transition-colors">
                        #{seller.rank}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm font-black group-hover:border-primary/50 transition-colors">
                          {seller.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm font-bold text-white group-hover:text-primary transition-colors uppercase tracking-tight">
                          {seller.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-base font-black text-primary tabular-nums group-hover:scale-110 transition-transform inline-block">
                        {seller.value || "--"}
                      </span>
                    </td>
                  </tr>
                ))}
                {rest.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-20 text-center">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest opacity-30">Sem mais posições</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
