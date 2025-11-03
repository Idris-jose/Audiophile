import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import { useState } from "react";
import CartModal from "./CartModal";
export default function Navbar() {
  const navItems = ["HOME", "HEADPHONES", "SPEAKERS", "EARPHONES"];

   const { cart } = useCart();
  const [showCart, setShowCart] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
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

    <button onClick={() => setShowCart(true)} className="relative">
        <ShoppingCart className="w-6 h-6 text-white hover:text-[#D87D4A] transition-colors" />
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full px-2">
            {totalItems}
          </span>
        )}
      </button>
    </nav>
     {showCart && <CartModal onClose={() => setShowCart(false)} />}

     </>
  );
}
