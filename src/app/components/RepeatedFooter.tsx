import Image from "next/image";

import Link from "next/link";

export default function RepeatedFooter() {
  const items = [
    {
      image: "/image-removebg-preview(41).png",
      title: "HEADPHONES",
      path: "/products/categories/headphones",
    },
    {
      image: "/speakersimage.png",
      title: "SPEAKERS",
      path: "/products/categories/speakers",
    },
    {
      image: "/headphonesimage.png",
      title: "EARPHONES",
      path: "/products/categories/earphones",
    },
  ];

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-8 my-20 px-6 lg:px-20">
      {items.map((item) => (
        <div 
        key={item.title}
        className="relative bg-[#F1F1F1] rounded-xl h-[204px] w-[350px] flex flex-col items-center justify-end pt-16 pb-6">
          {/* Product image */}
          <div className="absolute -top-8">
            <Image
              src={item.image}
              alt={item.title}
              width={100}
              height={100}
              className="object-contain"
            />
          </div>

          {/* Text + Button */}
          <div className="text-center mt-16">
            <h2 className="text-[18px] font-bold uppercase mb-4">
              {item.title}
            </h2>
            <Link
              href={item.path}
              className="text-[13px] font-semibold uppercase tracking-wider text-gray-500 hover:text-[#D87D4A] transition-colors"
            >
              Shop 
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
