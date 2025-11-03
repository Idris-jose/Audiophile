'use client';
import { notFound } from "next/navigation";
import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Footer1 from "@/app/components/Footer1";
import CustomButton from "@/app/components/Button";
import RepeatedFooter from "@/app/components/RepeatedFooter";
import { products } from "@/app/data/productsData";
import { useRouter} from "next/navigation";
import { use } from "react";
import { useState } from "react";
import { useCart } from "@/app/context/CartContext";



export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = products.find((p) => p.slug === slug);
  const router = useRouter()

  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);

  if (!product) return notFound();

  const handleAdd = () => setQuantity(q => q + 1);
  const handleSubtract = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    addToCart({
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.mainImage,
      quantity,
    });
  };


  return (
    <>
      <Navbar />

     
      <main className="max-w-6xl mx-auto px-6 py-16 flex flex-col gap-24">
      <button type="button" className="self-start " onClick={() => router.back()}>
        Go Back
      </button>

        {/* Top Section */}
        <div className="flex flex-col lg:flex-row items-center gap-16">
            {/* Left - Image */}
            <div className="bg-[#F1F1F1] p-10 w-full lg:w-1/2 rounded-xl flex items-center justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              <Image
              src={product.mainImage}
              alt={product.name}
              fill
              className="object-contain"
              />
            </div>
            </div>

          {/* Right - Details */}
          <div className="flex flex-col text-center lg:text-left max-w-md space-y-6">
            {product.newProduct && (
              <p className="text-[#D87D4A] uppercase tracking-[8px] text-sm">
                New Product
              </p>
            )}
            <h1 className="text-4xl font-bold uppercase">{product.name}</h1>
            <p className="text-gray-600 text-[15px] leading-relaxed">
              {product.description}
            </p>
            <p className="text-lg font-semibold tracking-wide">
              $ {product.price.toLocaleString()}
            </p>

             <div className="flex items-center gap-4">
            <div className="flex items-center bg-gray-100 px-3 py-2 rounded">
              <button onClick={handleSubtract} className="px-2">-</button>
              <span className="px-4">{quantity}</span>
              <button onClick={handleAdd} className="px-2">+</button>
            </div>
            
            <CustomButton
              text="Add to Cart"
              backgroundcolor="#D87D4A"
              hovercolor="#fbaf85"
              onClick={handleAddToCart}
            />
          </div>
          </div>
        </div>

        {/* Features & In the Box */}
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-2/3">
            <h2 className="text-2xl font-bold uppercase mb-4">Features</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">
              {product.features}
            </p>
          </div>

          <div className="lg:w-1/3">
            <h2 className="text-2xl font-bold uppercase mb-4">In the Box</h2>
            <ul className="space-y-2">
              {product.boxItems.map((item, index) => (
                <li key={index} className="flex gap-3">
                  <span className="text-[#D87D4A] font-bold">
                    {item.quantity}x
                  </span>
                  <span className="text-gray-600">{item.item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Gallery Section */}
        <div className="flex flex-col items-center lg:flex-row gap-6">
          <div className="lg:w-1/2 space-y-6">
            <div className="w-full h-48 sm:h-56 lg:h-64 overflow-hidden rounded-lg relative">
              <Image
                src={product.gallery.first}
                alt={`${product.name} gallery image 1`}
                fill
                className="object-cover w-full h-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="w-full h-48 sm:h-56 lg:h-64 overflow-hidden rounded-lg relative">
              <Image
                src={product.gallery.second}
                alt={`${product.name} gallery image 2`}
                fill
                className="object-cover w-full h-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
          <div className="lg:w-1/2">
            <div className="w-full h-48 sm:h-56 lg:h-[592px] overflow-hidden rounded-lg relative">
              <Image
                src={product.gallery.third}
                alt={`${product.name} gallery image 3`}
                fill
                className="object-cover w-full h-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </main>
      <RepeatedFooter />
      <Footer1 />
      <Footer />
    </>
  );
}
