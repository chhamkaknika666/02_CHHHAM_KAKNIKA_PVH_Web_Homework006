"use client"
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function NavMain({ items }) {
  const pathname = usePathname()

  return (
    <SidebarMenu>
      <div className="text-[10px] font-bold text-slate-500 px-4 py-2 uppercase">Main Menu</div>
      {items.map((item) => (
        <SidebarMenuItem key={item.title}>
          <SidebarMenuButton 
            asChild 
            isActive={pathname === item.url}
            className="hover:bg-blue-50 hover:text-blue-600 transition-all py-6"
          >
            <Link href={item.url} className="flex items-center gap-3 font-medium">
              <span className={pathname === item.url ? "text-blue-600" : "text-slate-500"}>
                {item.icon}
              </span>
              <span>{item.title}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}