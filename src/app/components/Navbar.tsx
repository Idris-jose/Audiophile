import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function Navbar() {
  const navItems = ["HOME", "HEADPHONES", "SPEAKERS", "EARPHONES"];

  return (
    <nav className="w-full bg-[#0E0E0E] text-white h-20 flex items-center px-8 border-b border-gray-800">
      <div className="font-extrabold text-xl tracking-wide">audiophile</div>

      <div className="flex-1 flex justify-center space-x-10">
        {navItems.map((item) => {
          const path = item === "HOME" ? "/Home" : `/products/categories/${item.toLowerCase()}`;

          return (
            <Link
              key={item}
              href={path}
              className="text-[13px] font-light uppercase tracking-[2px] hover:text-[#D87D4A] transition-colors"
            >
              {item}
            </Link>
          );
        })}
      </div>

      <ShoppingCart className="text-white cursor-pointer" size={22} />
    </nav>
  );
}
