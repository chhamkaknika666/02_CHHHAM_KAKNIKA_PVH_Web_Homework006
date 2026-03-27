import ProductHomepageCardComponent from "./components/ProductHomepageCardComponent";
import CustomerHomepageCardComponent from "./components/CustomerHomepageCardComponent";
import { NavMain } from "@/components/nav-main";
import { LayoutDashboard, Package, Users, Settings } from "lucide-react";

export default function Home() {
  const menuItems = [
    {
      title: "Dashboard",
      url: "/dashboard",
      icon: <LayoutDashboard className="size-5" />,
    },
    {
      title: "Products",
      url: "/dashboard/products",
      icon: <Package className="size-5" />,
    },
    {
      title: "Customers",
      url: "/dashboard/customers",
      icon: <Users className="size-5" />,
    },
  ];

  return (
    <div className="flex flex-col gap-8 p-8 bg-slate-50 min-h-screen">
         <NavMain items={menuItems} />
      <div className="flex flex-wrap gap-8 justify-center items-start lg:flex-nowrap">
        <ProductHomepageCardComponent />
        <CustomerHomepageCardComponent />
      </div>
    </div>
  );
}