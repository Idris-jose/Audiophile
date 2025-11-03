'use client';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "@/app/context/CartContext";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { useState } from "react";
import Sucess from "../components/Sucess";

const checkoutSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone number required"),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  zip: z.string().min(4, "ZIP code required"),
  country: z.string().min(2, "Country is required"),
  paymentMethod: z.enum(["e-money", "cash"]),
  eMoneyNumber: z.string().min(1, "E-Money Number is required").optional(),
  eMoneyPin: z.string().min(1, "E-Money PIN is required").optional(),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [showSuccess, setShowSuccess] = useState(false);
  const createOrder = useMutation(api.orders.createOrder);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
     defaultValues: {
      paymentMethod: undefined,
    },
  });

  const handleSubmitOrder = async (data: CheckoutForm) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = 0; // Assuming no shipping cost
    const tax = 0; // Assuming no tax
    const grandTotal = subtotal + shipping + tax;

    try {
      const order = await createOrder({
        customer: {
          name: data.name,
          email: data.email,
          phone: data.phone,
        },
        shipping: {
          address: data.address,
          zip: data.zip,
          city: data.city,
          country: data.country,
        },
        items: cart.map(item => ({
          id: item.slug,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        totals: {
          subtotal,
          shipping,
          tax,
          grandTotal,
        },
      });

      console.log("Order saved:", order);
      clearCart();
      setShowSuccess(true);
    } catch (err) {
      console.error("Error saving order:", err);
      alert("Error saving order. Please try again.");
    }
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
    const router = useRouter();

   const paymentMethod = useWatch({
    control,
    name: "paymentMethod",
  });

  return (
    <>
    <Navbar />
    <main className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-3 gap-10">
     
      {/* LEFT: Checkout Form */}
      <form
        onSubmit={handleSubmit(handleSubmitOrder)}
        className="bg-white p-8 rounded-lg shadow space-y-6 lg:col-span-2"
      >
        <button type="button" className="self-start " onClick={() => router.back()}>
        Go Back
      </button>
        <h1 className="text-3xl font-bold uppercase mb-6">Checkout</h1>

        <section>
          <h2 className="text-orange-500 text-[13px] font-medium uppercase mb-4">
            Billing Details
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-semibold">Name</label>
              <input
                {...register("name")}
                className="w-full border border-[#CFCFCF] px-3 py-2 rounded"
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-[12px]font-semibold">Email</label>
              <input
                {...register("email")}
                className="w-full border border-[#CFCFCF] px-3 py-2 rounded"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            <div className="md:col-span-2">
              <label className="block text-[12px] font-semibold">Phone</label>
              <input
                {...register("phone")}
                className="w-full border border-[#CFCFCF] px-3 py-2 rounded"
              />
              {errors.phone && <p className="text-red-500 text-[12px]">{errors.phone.message}</p>}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-orange-500 text-[13px] font-medium uppercase mb-4">
            Shipping Info
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-[12px] font-semibold">Address</label>
              <input
                {...register("address")}
                className="w-full border border-[#CFCFCF] px-3 py-2 rounded"
              />
              {errors.address && <p className="text-red-500 text-[12px]">{errors.address.message}</p>}
            </div>
            <div>
              <label className="block text-[12px] font-semibold">City</label>
              <input
                {...register("city")}
                className="w-full border border-[#CFCFCF] px-3 py-2 rounded"
              />
              {errors.city && <p className="text-red-500 text-[12px]">{errors.city.message}</p>}
            </div>
            <div>
              <label className="block text-[12px] font-semibold">ZIP Code</label>
              <input
                {...register("zip")}
                className="w-full border border-[#CFCFCF] px-3 py-2 rounded"
              />
              {errors.zip && <p className="text-red-500 text-[12px]">{errors.zip.message}</p>}
            </div>
            <div className="md:col-span-2">
              <label className="block text-[12px] font-semibold">Country</label>
              <input
                {...register("country")}
                className="w-full border border-[#CFCFCF] px-3 py-2 rounded"
              />
              {errors.country && <p className="text-red-500 text-[12px]">{errors.country.message}</p>}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-orange-500 text-[13px] font-medium uppercase mb-4">
            Payment Details
          </h2>

             <div className="mb-4 flex justify-between items-start gap-8">
  {/* Left side - heading */}
  <h2 className="text-[13px] font-medium uppercase whitespace-nowrap">
    Payment Method
  </h2>

  {/* Right side - options */}
  <div className="flex flex-col gap-4 w-full max-w-xs">
    <label className="flex border border-[#CFCFCF] rounded-md p-4 hover:border-[#D87D4A] items-center gap-4 cursor-pointer w-full">
      <input
        type="radio"
        value="e-money"
        {...register("paymentMethod")}
        className="cursor-pointer accent-[#D87D4A]"
      />
      <span className="flex-1">E-Money</span>
    </label>

    <label className="flex border border-[#CFCFCF] rounded-md p-4 hover:border-[#D87D4A] items-center gap-4 cursor-pointer w-full">
      <input
        type="radio"
        value="cash"
        {...register("paymentMethod")}
        className="cursor-pointer accent-[#D87D4A]"
      />
      <span className="flex-1">Cash on Delivery</span>
    </label>
  </div>

  {/* Error message */}
  {errors.paymentMethod && (
    <p className="text-red-500 text-sm w-full col-span-2">
      {errors.paymentMethod.message}
    </p>
  )}
</div>

              {paymentMethod === "e-money" && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <label className="block">
            <span className="text-sm font-semibold text-gray-700">E-Money Number</span>
            <input
              type="text"
              {...register("eMoneyNumber")}
              placeholder="238521993"
              className="w-full mt-1 border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#D87D4A]"
            />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-gray-700">E-Money PIN</span>
            <input
              type="text"
              {...register("eMoneyPin")}
              placeholder="6891"
              className="w-full mt-1 border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-[#D87D4A]"
            />
          </label>
        </div>
      )}

      {paymentMethod === "cash" && (
        <div className="mt-6 flex items-start gap-4">
          <img
            src="/Shape (1).svg"
            alt="cash on delivery"
            className="w-10 h-10"
          />
          <p className="text-sm text-gray-600 leading-relaxed">
            The ‘Cash on Delivery’ option enables you to pay in cash when our
            delivery courier arrives at your residence. Just make sure your
            address is correct so that your order will not be cancelled.
          </p>
        </div>
      )}
        </section>

        
      </form>

      {/* RIGHT: Order Summary */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="font-bold uppercase mb-4">Summary</h2>
        <div className="space-y-3">
          {cart.map((item) => (
             <div key={item.slug} className="flex items-center justify-between pb-3">
                        <div className="flex items-center gap-3">
                          <div className="flex justify-center p-2 items-center rounded bg-[#F1F1F1] w-[64px] h-[64px] overflow-hidden">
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

                        <h1 className="font-semibold text-sm text-gray-400">x{item.quantity}</h1>
                      </div>
                    ))}
        </div>

       
        <div className="flex justify-between font-semibold">
          <span className="text-gray-400">Total</span>
          <span>₦{total.toLocaleString()}</span>
        </div>

        <button
          type="button"
          onClick={handleSubmit(handleSubmitOrder)}
          className="w-full bg-orange-500 mt-5 hover:bg-orange-600 text-white py-3 rounded uppercase font-medium tracking-wide"
        >
          Continue
        </button>
      </div>
    </main>
    {showSuccess && <Sucess />}
    <Footer />
    </>
  );
}
