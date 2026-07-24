"use client"

import { Home, Search, LayoutGrid } from "lucide-react"
import { cn } from "@/lib/utils"

const menu = [
  { label: "Home", icon: Home, active: true },
  { label: "Explore", icon: Search, active: false },
  { label: "Library", icon: LayoutGrid, active: false },
]

const playlists = ["After Hours Mix", "Productivity Flows", "Late Night Jazz", "Discovery Daily"]

export function LibraryNav() {
  return (
    <nav aria-label="Library" className="flex h-full flex-col gap-8 bg-sidebar p-4 lg:p-6">
      <div className="flex flex-col gap-1">
        <p className="px-3 pb-2 text-[0.7rem] font-medium tracking-[0.14em] text-muted-foreground uppercase">Menu</p>
        {menu.map((item) => (
          <button
            key={item.label}
            type="button"
            aria-current={item.active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
              item.active
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-foreground",
            )}
          >
            <item.icon className="size-4 shrink-0" aria-hidden="true" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-1">
        <p className="px-3 pb-2 text-[0.7rem] font-medium tracking-[0.14em] text-muted-foreground uppercase">
          Your playlists
        </p>
        {playlists.map((name) => (
          <button
            key={name}
            type="button"
            className="rounded-md px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent/50 hover:text-foreground"
          >
            {name}
          </button>
        ))}
      </div>
    </nav>
  )
}
