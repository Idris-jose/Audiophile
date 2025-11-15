'use client';
import Image from "next/image";
import CustomButton from "../components/Button";

export default function Product1({firsttext,secondtext,thirdtext,fourthtext,image,slug}:{firsttext?:string,secondtext:string,thirdtext:string,fourthtext:string,image:string,slug:string}){
    return(
        <main className="min-h-screen  mt-5 flex items-center justify-center">
                    <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-16">

                      {/* Left image */}
                      <div className="flex justify-center rounded bg-[#F1F1F1] p-10 lg:justify-end w-full">
                        <Image
                          src={image}
                          alt="XX99 Mark II Headphones"
                          width={400}
                          height={400}
                          className="object-contain"
                          priority
                        />
                      </div>

                       {/* Right content */}
                      <div className="flex flex-col text-center lg:text-left max-w-md">
                        <p className="text-[14px] tracking-[10px] text-[#D87D4A] uppercase mb-4">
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
                    </div>
                  </main>
    )
}
