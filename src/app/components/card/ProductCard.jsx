import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function ProductCard({ product }) {
  console.log(product)
  return (
    <div className="bg-white rounded-[32px] p-4 shadow-sm border border-slate-50 flex flex-col gap-4">
      <div className="relative aspect-square bg-[#101828] rounded-[24px] overflow-hidden flex items-center justify-center">
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full w-fit uppercase">New</span>
          <div className="bg-white/10 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <span className="text-yellow-400 text-xs">★</span> 4.9
          </div>
        </div>
        <img 
          src={product.imageUrl || "https://m.media-amazon.com/images/I/71oOshXvHjL._AC_SL1500_.jpg"} 
          alt={product.name}
          className="w-4/5 h-4/5 object-contain rotate-[-10deg]"
        />
      </div>

      <div className="flex flex-col gap-1 px-1">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter">Flagship Series</span>
            <h3 className="font-extrabold text-slate-900 truncate max-w-[150px]">{product.name}</h3>
          </div>
          <span className="font-black text-slate-900">${product.price.toLocaleString()}</span>
        </div>
        <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed mt-1">
          {product.description}
        </p>
      </div>

      <Link href={`/dashboard/products/${product.productId}`} className="w-full bg-[#101828] text-white py-3 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold hover:bg-slate-800 transition-all">
        View Product <ArrowUpRight size={14} />
      </Link>
    </div>
  );
}