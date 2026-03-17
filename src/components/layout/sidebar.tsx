"use client"

import { LayoutDashboard, Users, FileText, Settings, BarChart3, Target, PieChart } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: Target, label: "Sales Goals", href: "/goals" },
  { icon: Users, label: "Customers", href: "/customers" },
  { icon: FileText, label: "Reports", href: "/reports" },
  { icon: PieChart, label: "Segment", href: "/segment" },
  { icon: Settings, label: "Settings", href: "/settings" },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-white/5 bg-background hidden lg:flex flex-col h-screen fixed left-0 top-0">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
            V
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">Sales Vista</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-1 mt-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-muted-foreground group-hover:text-primary")} />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2">Team Plan</p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">95% Used</span>
            <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded">PRO</span>
          </div>
          <div className="h-1.5 w-full bg-white/10 rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-primary w-[95%] transition-all duration-500" />
          </div>
        </div>
      </div>
    </aside>
  )
}
