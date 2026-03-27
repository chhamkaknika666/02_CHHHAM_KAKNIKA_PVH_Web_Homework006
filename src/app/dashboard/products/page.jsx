"use client"
import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import ProductCard from "@/app/components/card/ProductCard";

export default function ProductPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://homework-api.noevchanmakara.site/api/v1/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.payload) {
          setProducts(data.payload);
        }
      });
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-black text-slate-900">List of All Product</h1>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full bg-white border border-slate-200 rounded-xl py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.productId} product={product} />
        ))}
      </div>
    </div>
  );
}