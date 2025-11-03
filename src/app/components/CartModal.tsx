'use client';
import { useCart } from "@/app/context/CartContext";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CartModal({ onClose }: { onClose: () => void }) {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const router = useRouter();
  return (
   <div
  onClick={onClose}
  className="fixed inset-0 bg-black/50 flex justify-end items-start z-50"
>
  <div
    className="bg-white rounded-lg w-[90%] max-w-md p-6 mt-6 mr-6 relative shadow-xl animate-in fade-in duration-200"
    onClick={(e) => e.stopPropagation()}
  >
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-semibold">Cart ({cart.length})</h2>
      <button
        onClick={clearCart}
        className="hover:text-[#D87D4A] text-gray-400 py-2 rounded hover:underline"
      >
        Remove All
      </button>
    </div>

    {cart.length === 0 ? (
      <p className="text-gray-500 text-sm">Your cart is empty.</p>
    ) : (
      <div className="space-y-4 max-h-64 overflow-y-auto">
        {cart.map((item) => (
          <div key={item.slug} className="flex items-center justify-between pb-3">
            <div className="flex items-center gap-3">
              <div className="flex justify-center p-2 items-center rounded bg-[#F1F1F1] w-[64px] h-[64px] ">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={64}
                  height={64}
                  className="object-contain max-w-full max-h-full"
                />
              </div>
              <div>
                <p className="font-medium text-sm">{item.name}</p>
                <p className="text-gray-500 text-sm">
                  ₦{item.price.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="flex items-center bg-gray-100 rounded">
              <button
                onClick={() =>
                  updateQuantity(item.slug, Math.max(item.quantity - 1, 1))
                }
                className="px-2"
              >
                -
              </button>
              <span className="px-2">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.slug, item.quantity + 1)}
                className="px-2"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    )}

    {cart.length > 0 && (
      <>
        <div className="flex justify-between mt-4 font-semibold">
          <span>Total</span>
          <span>₦{total.toLocaleString()}</span>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={() => router.push("/checkout")}
            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded uppercase text-sm"
          >
            Checkout
          </button>
        </div>
      </>
    )}
  </div>
</div>

  );
}
