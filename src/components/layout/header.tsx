"use client"

import { Bell, Search, User, ChevronDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export function DashboardHeader() {
  return (
    <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-background/50 backdrop-blur-md sticky top-0 z-40">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search deals, people, or reports..." 
            className="pl-10 bg-white/5 border-none rounded-xl focus-visible:ring-primary/50 transition-all duration-200"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-primary transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background" />
        </Button>
        
        <div className="h-8 w-px bg-white/10" />

        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold group-hover:text-primary transition-colors">Alex Morgan</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Sales Manager</p>
          </div>
          <Avatar className="h-10 w-10 border-2 border-primary/20 group-hover:border-primary transition-all duration-200">
            <AvatarImage src="https://picsum.photos/seed/user1/200" />
            <AvatarFallback>AM</AvatarFallback>
          </Avatar>
          <ChevronDown className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </div>
      </div>
    </header>
  )
}
