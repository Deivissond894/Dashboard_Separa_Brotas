
"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Trophy, Award, Loader2, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy } from "firebase/firestore"

export function SalesRanking() {
  const db = useFirestore()
  
  const rankingRef = useMemoFirebase(() => {
    if (!db) return null
    return query(collection(db, "ranking"), orderBy("rank", "asc"))
  }, [db])

  const { data: sellers, isLoading: loading } = useCollection(rankingRef)

  if (loading) {
    return (
      <Card className="bg-card/30 backdrop-blur-md border-white/5 shadow-2xl h-96 flex items-center justify-center">
        <Loader2 className="animate-spin h-12 w-12 text-primary" />
      </Card>
    )
  }

  const displaySellers = sellers && sellers.length > 0 ? sellers : []

  if (displaySellers.length === 0) {
    return (
      <Card className="bg-card/30 backdrop-blur-md border-white/5 shadow-2xl p-12 flex flex-col items-center justify-center text-center gap-4">
        <Users className="w-12 h-12 text-muted-foreground/20" />
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-white uppercase tracking-tight">Ranking de Operadores</h3>
          <p className="text-sm text-muted-foreground">Aguardando dados na coleção 'ranking' do Firestore...</p>
        </div>
      </Card>
    )
  }

  const topThree = [
    displaySellers[1], // 2nd
    displaySellers[0], // 1st
    displaySellers[2], // 3rd
  ].filter(Boolean)

  const rest = displaySellers.slice(3)

  return (
    <Card className="bg-card/30 backdrop-blur-md border-white/5 shadow-2xl h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-xl font-bold uppercase tracking-tight text-white">Desempenho Por Operador</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-8">
        <div className="lg:col-span-5 flex items-end justify-center gap-2 pt-8 sm:pt-12">
          {topThree.map((seller: any, idx) => {
            const isFirst = seller.rank === 1
            const isSecond = seller.rank === 2
            const isThird = seller.rank === 3

            return (
              <div key={seller.id || idx} className="flex flex-col items-center flex-1 max-w-[140px] group">
                <div className="relative mb-4">
                  <Avatar className={cn(
                    "border-4 transition-all duration-500",
                    isFirst ? "w-20 h-20 sm:w-28 sm:h-28 border-primary scale-110 shadow-[0_0_30px_rgba(255,204,0,0.4)]" : 
                    isSecond ? "w-14 h-14 sm:w-20 sm:h-20 border-secondary" : 
                    "w-12 h-12 sm:w-16 sm:h-16 border-accent"
                  )}>
                    <AvatarFallback className={cn(
                      "bg-white/10 text-white font-black",
                      isFirst ? "text-4xl sm:text-6xl" : 
                      isSecond ? "text-2xl sm:text-4xl" : 
                      "text-xl sm:text-3xl"
                    )}>
                      {seller.name?.charAt(0).toUpperCase() || "?"}
                    </AvatarFallback>
                  </Avatar>
                  <div className={cn(
                    "absolute -bottom-1 -right-1 w-5 h-5 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-black text-white shadow-xl z-20",
                    isFirst ? "bg-primary text-background" : 
                    isSecond ? "bg-secondary" : 
                    "bg-accent"
                  )}>
                    {seller.rank}
                  </div>
                </div>
                
                <p className={cn(
                  "font-black text-white mb-0.5 text-center whitespace-nowrap",
                  isFirst ? "text-sm sm:text-lg" : "text-xs sm:text-sm"
                )}>{seller.value || "--"}</p>
                <p className="text-[9px] sm:text-[11px] text-muted-foreground mb-3 text-center line-clamp-1 px-1">{seller.name}</p>

                <div className={cn(
                  "w-full rounded-t-2xl flex flex-col items-center justify-center p-4 relative overflow-hidden transition-all duration-500",
                  isFirst ? "h-40 sm:h-52 bg-primary/20 border-t-2 border-primary shadow-[inset_0_20px_40px_rgba(255,204,0,0.05)]" : 
                  isSecond ? "h-28 sm:h-36 bg-white/5 border-t border-white/10" : 
                  "h-20 sm:h-24 bg-white/5 border-t border-white/10"
                )}>
                  {isFirst ? (
                    <Trophy className="w-8 h-8 sm:w-12 sm:h-12 text-primary animate-bounce" />
                  ) : (
                    <Award className="w-5 h-5 sm:w-8 sm:h-8 text-muted-foreground/50" />
                  )}
                  {isFirst && (
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-50" />
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="lg:col-span-7 flex flex-col">
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm flex-1">
            <table className="w-full text-left border-collapse">
              <thead className="bg-white/5 text-[10px] sm:text-xs uppercase font-bold tracking-widest text-muted-foreground">
                <tr>
                  <th className="px-4 sm:px-6 py-4">Rank</th>
                  <th className="px-4 sm:px-6 py-4">Operador</th>
                  <th className="px-4 sm:px-6 py-4 text-right">Tempo Médio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {rest.map((seller: any) => (
                  <tr key={seller.id || seller.rank} className="hover:bg-white/10 transition-all duration-200 group">
                    <td className="px-4 sm:px-6 py-3.5 text-sm font-bold text-muted-foreground/60 group-hover:text-white">#{seller.rank}</td>
                    <td className="px-4 sm:px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10 border border-white/10 group-hover:border-primary/50 transition-colors">
                          <AvatarFallback className="bg-white/10 text-white text-xl font-black">
                            {seller.name?.charAt(0).toUpperCase() || "?"}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors">{seller.name}</span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 text-sm sm:text-base font-black text-primary text-right tabular-nums">
                      {seller.value || "--"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
