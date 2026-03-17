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
    <Card className="bg-card/30 backdrop-blur-md border-white/5 shadow-2xl h-full">
      <CardHeader>
        <CardTitle className="text-xl font-bold uppercase tracking-tight">Desempenho por Vendedor</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Pódio Section */}
        <div className="lg:col-span-2 flex items-end justify-center gap-2 pt-12 pb-4">
          {topThree.map((seller, idx) => {
            const isFirst = seller.rank === 1
            const isSecond = seller.rank === 2
            const isThird = seller.rank === 3

            return (
              <div key={seller.rank} className="flex flex-col items-center flex-1 max-w-[120px]">
                <div className="relative mb-4">
                  <Avatar className={cn(
                    "border-4 transition-all duration-300",
                    isFirst ? "w-24 h-24 border-primary scale-110 shadow-[0_0_20px_rgba(255,204,0,0.3)]" : 
                    isSecond ? "w-16 h-16 border-secondary" : 
                    "w-14 h-14 border-accent"
                  )}>
                    <AvatarImage src={seller.avatar} />
                    <AvatarFallback>{seller.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className={cn(
                    "absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-md",
                    isFirst ? "bg-primary text-background" : 
                    isSecond ? "bg-destructive" : 
                    "bg-destructive"
                  )}>
                    {seller.rank}
                  </div>
                </div>
                
                <p className="text-xs font-bold text-white mb-1 text-center whitespace-nowrap">{seller.value}</p>
                <p className="text-[10px] text-muted-foreground mb-3 text-center">{seller.name}</p>

                <div className={cn(
                  "w-full rounded-t-xl flex flex-col items-center justify-center p-4 relative overflow-hidden",
                  isFirst ? "h-32 bg-primary/20 border-t-2 border-primary" : 
                  isSecond ? "h-24 bg-white/5 border-t border-white/10" : 
                  "h-16 bg-white/5 border-t border-white/10"
                )}>
                  {isFirst ? (
                    <Trophy className="w-10 h-10 text-primary animate-pulse" />
                  ) : (
                    <Award className="w-6 h-6 text-muted-foreground" />
                  )}
                  {isFirst && (
                    <div className="absolute -bottom-4 w-full h-8 bg-primary/10 blur-xl rounded-full" />
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Tabela Section */}
        <div className="lg:col-span-3">
          <div className="rounded-lg overflow-hidden border border-white/5 bg-white/5">
            <table className="w-full text-left">
              <thead className="bg-secondary/40 text-[10px] uppercase font-bold tracking-widest text-white">
                <tr>
                  <th className="px-4 py-3">Rank</th>
                  <th className="px-4 py-3">Foto</th>
                  <th className="px-4 py-3">Vendedor</th>
                  <th className="px-4 py-3 text-right">Faturamento</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {rest.map((seller) => (
                  <tr key={seller.rank} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-2 text-sm font-bold text-muted-foreground">{seller.rank}</td>
                    <td className="px-4 py-2">
                      <Avatar className="h-8 w-8 border border-white/10">
                        <AvatarImage src={seller.avatar} />
                        <AvatarFallback>{seller.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                    </td>
                    <td className="px-4 py-2 text-sm font-medium text-white">{seller.name}</td>
                    <td className="px-4 py-2 text-sm font-bold text-primary text-right">{seller.value}</td>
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
