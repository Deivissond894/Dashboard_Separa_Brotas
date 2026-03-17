"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Medal, Award } from "lucide-react"
import { cn } from "@/lib/utils"

const sellers = [
  { rank: 1, name: "Carla Ferreira", value: "R$ 4,71 M", avatar: "https://picsum.photos/seed/seller1/100" },
  { rank: 2, name: "Alex Morgan", value: "R$ 3,3 M", avatar: "https://picsum.photos/seed/seller2/100" },
  { rank: 3, name: "Gustavo Gomes", value: "R$ 2,45 M", avatar: "https://picsum.photos/seed/seller3/100" },
  { rank: 4, name: "Felipe Gonçalves", value: "R$ 1.676.337", avatar: "https://picsum.photos/seed/seller4/100" },
  { rank: 5, name: "Leonardo Cardoso", value: "R$ 1.607.712", avatar: "https://picsum.photos/seed/seller5/100" },
  { rank: 6, name: "Isabella Sousa", value: "R$ 870.302", avatar: "https://picsum.photos/seed/seller6/100" },
  { rank: 7, name: "Kaua Araujo", value: "R$ 821.425", avatar: "https://picsum.photos/seed/seller7/100" },
]

export function SalesRanking() {
  const topThree = [
    sellers[1], // 2nd
    sellers[0], // 1st
    sellers[2], // 3rd
  ]

  const rest = sellers.slice(3)

  return (
    <Card className="bg-card/30 backdrop-blur-md border-white/5 shadow-2xl h-full flex flex-col">
      <CardHeader>
        <CardTitle className="text-xl font-bold uppercase tracking-tight">Desempenho por Vendedor</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-8">
        {/* Pódio Section */}
        <div className="lg:col-span-5 flex items-end justify-center gap-2 pt-8 sm:pt-12">
          {topThree.map((seller, idx) => {
            const isFirst = seller.rank === 1
            const isSecond = seller.rank === 2
            const isThird = seller.rank === 3

            return (
              <div key={seller.rank} className="flex flex-col items-center flex-1 max-w-[140px] group">
                <div className="relative mb-4">
                  <Avatar className={cn(
                    "border-4 transition-all duration-500",
                    isFirst ? "w-20 h-20 sm:w-28 sm:h-28 border-primary scale-110 shadow-[0_0_30px_rgba(255,204,0,0.4)]" : 
                    isSecond ? "w-14 h-14 sm:w-20 sm:h-20 border-secondary" : 
                    "w-12 h-12 sm:w-16 sm:h-16 border-accent"
                  )}>
                    <AvatarImage src={seller.avatar} />
                    <AvatarFallback>{seller.name.substring(0, 2)}</AvatarFallback>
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
                )}>{seller.value}</p>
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

        {/* Tabela Section */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="rounded-xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm flex-1">
            <table className="w-full text-left border-collapse">
              <thead className="bg-white/5 text-[10px] sm:text-xs uppercase font-bold tracking-widest text-muted-foreground">
                <tr>
                  <th className="px-4 sm:px-6 py-4">Rank</th>
                  <th className="px-4 sm:px-6 py-4">Vendedor</th>
                  <th className="px-4 sm:px-6 py-4 text-right">Faturamento</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {rest.map((seller) => (
                  <tr key={seller.rank} className="hover:bg-white/10 transition-all duration-200 group">
                    <td className="px-4 sm:px-6 py-3.5 text-sm font-bold text-muted-foreground/60 group-hover:text-white">#{seller.rank}</td>
                    <td className="px-4 sm:px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8 sm:h-9 sm:w-9 border border-white/10 group-hover:border-primary/50 transition-colors">
                          <AvatarImage src={seller.avatar} />
                          <AvatarFallback>{seller.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors">{seller.name}</span>
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-3.5 text-sm sm:text-base font-black text-primary text-right tabular-nums">
                      {seller.value}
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
