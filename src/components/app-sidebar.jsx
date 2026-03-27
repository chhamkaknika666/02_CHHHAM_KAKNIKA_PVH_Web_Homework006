import { NavMain } from "@/components/nav-main";
import { Sidebar, SidebarContent, SidebarHeader, SidebarFooter } from "@/components/ui/sidebar";
import { LayoutDashboard, ShoppingBag, Users, FolderTree, Settings, LogOut } from "lucide-react";

const navData = [
  { title: "Dashboard", url: "/", icon: <LayoutDashboard size={20} /> },
  { title: "Products", url: "/dashboard/products", icon: <ShoppingBag size={20} /> },
  { title: "Customer", url: "/dashboard/customers", icon: <Users size={20} /> },
  { title: "Categories", url: "/dashboard/categories", icon: <FolderTree size={20} /> },
  { title: "Settings", url: "/dashboard/settings", icon: <Settings size={20} /> },
];

export function AppSidebar() {
  return (
    <Sidebar className="border-r border-slate-100">
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-3">
          <div className="bg-cyan-400 p-2 rounded-xl text-white shadow-sm shadow-cyan-200">
            <ShoppingBag size={22} />
          </div>
          <div>
            <div className="font-extrabold text-sm text-slate-900 leading-none tracking-tight">HRD SHOP</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">ADMIN V2.0</div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <NavMain items={navData} />
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-slate-50">
        <button className="flex items-center gap-3 px-4 py-2 text-red-500 font-bold text-sm hover:bg-red-50 w-full rounded-lg transition-colors">
          <div className="bg-slate-900 text-white p-1.5 rounded-full text-[10px]">N</div>
          Sign Out
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}