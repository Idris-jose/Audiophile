'use client';
import Image from "next/image";
import CustomButton from "../components/Button";

export default function Product2({
  firsttext,
  secondtext,
  thirdtext,
  fourthtext,
  image,
  slug,
}: {
  firsttext?: string;
  secondtext: string;
  thirdtext: string;
  fourthtext: string;
  image: string;
  slug: string;
}) {
  return (
    <main className="min-h-screen mt-5 flex items-center justify-center">
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between w-full gap-16">
        {/* Text content first */}
        <div className="flex flex-col text-center lg:text-left max-w-md">
          <p className="text-[14px] tracking-[10px] text-gray-400 uppercase mb-4">
            {firsttext}
          </p>
          <h1 className="text-[56px] leading-[58px] font-bold uppercase mb-6">
            {secondtext}
            <br />
            {thirdtext}
          </h1>
          <p className="text-[15px] text-[#000000] mb-8 leading-relaxed">
            {fourthtext}
          </p>
          <CustomButton
            text="See Product"
            backgroundcolor="#D87D4A"
            onClick={() => {}}
            hovercolor="#fbaf85"
            link={`/products/${slug}`}
          />
        </div>

        {/* Image second */}
        <div className="flex items-center justify-center rounded bg-[#F1F1F1] p-10 lg:justify-end w-full">
          <Image
            src={image}
            alt={`${secondtext} ${thirdtext}`}
            width={300}
            height={300}
            className=""
            priority
          />
        </div>
      </div>
    </main>
  );
}
