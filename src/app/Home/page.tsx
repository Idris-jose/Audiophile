'use client'
import Navbar from "../components/Navbar";
import RepeatedFooter from "../components/RepeatedFooter";
import CustomButton from "../components/Button";
import Footer1 from "../components/Footer1";
import Footer from "../components/Footer";
import Image from "next/image";

export default function HomePage() {
    return (
        <>
<section className="bg-[#0E0E0E] text-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-18 xl:px-32">
          <Navbar />
          <main className="min-h-screen flex items-center justify-center">
            <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-16">
              {/* Left content */}
              <div className="flex flex-col text-center lg:text-left max-w-md">
                <p className="text-[14px] tracking-[10px] text-gray-400 uppercase mb-4">
                  New Product
                </p>
                <h1 className="text-[56px] leading-[58px] font-bold uppercase mb-6">
                  XX99 Mark II
                  <br />
                  Headphones
                </h1>
                <p className="text-[15px] text-gray-300 mb-8 leading-relaxed">
                  Experience natural, lifelike audio and exceptional build quality
                  made for the passionate music enthusiast.
                </p>
                <CustomButton
                  text="See Product"
                  backgroundcolor="#D87D4A"
                  onClick={() => {}}
                  hovercolor="#fbaf85"
                  link="/products/xx99-mark-ii"
                />
              </div>

              {/* Right image */}
              <div className="flex justify-center lg:justify-end w-full">
                <Image
                  src="/Bitmap.png"
                  alt="XX99 Mark II Headphones"
                  width={600}
                  height={600}
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </main>
        </div>
      </section>

      {/* White repeated footer section */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-18 xl:px-32">
          <RepeatedFooter />
        </div>
      </section>

      <section className="bg-[#D87D4A] text-white max-w-6xl mx-auto rounded-2xl mb-5 relative overflow-hidden">
        <div className="px-6 lg:px-18 xl:px-32">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative">
            {/* Image absolutely positioned at the bottom */}
            <div className="w-full lg:w-1/2 relative flex justify-center lg:justify-start">
              <Image
                src="/image-removebg-preview(38).png"
                alt="ZX9 Speaker"
                width={410}
                height={493}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
                priority
              />
            </div>

            {/* Content */}
            <div className="w-full lg:w-1/2 flex items-center z-10">
              <div className="flex flex-col text-center lg:text-left max-w-md">
                <h1 className="text-[56px] leading-[58px] font-bold uppercase mb-6 tracking-[1px]">
                  ZX9
                  <br />
                  Speaker
                </h1>
                <p className="text-body text-gray-200 mb-8 leading-relaxed opacity-90">
                  Upgrade to premium speakers that are phenomenally built to deliver truly remarkable sound.
                </p>
               
                 <CustomButton
                  text="See Product"
                  backgroundcolor="#0E0E0E"
                  onClick={() => console.log('See Product clicked')}
                  hovercolor="#4C4C4C"
                  link="/products/zx9"
                />
               
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="max-w-6xl mx-auto text-black rounded-2xl mb-20 p-20 bg-cover bg-center"
        style={{
          backgroundImage: "url('/Bitmap (2).png')",
          backgroundColor: '#F1F1F1',
        }}
      >
        <h1 className="text-[28px] leading-[58px] font-medium uppercase mb-6 tracking-[1px]">
          ZX7 SPEAKER
        </h1>

        <CustomButton
          text="See Product"
          border="#0E0E0E"
          onClick={() => console.log('See Product clicked')}
          hovercolor="#0E0E0E"
          link="/products/zx7"
        />
      </section>

      <section className="max-w-12xl mx-auto px-6 lg:px-18 xl:px-32 flex flex-col lg:flex-row items-center gap-8 justify-between mb-12">
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
          <Image
            src="/Bitmap (3).png"
            alt="YX1 Earphones"
            width={540}
            height={320}
            className="w-full lg:w-[520px] h-auto object-cover rounded-lg"
            priority
          />
        </div>

        <div className="w-full lg:w-1/2 bg-[#F1F1F1] rounded-lg p-8 lg:p-22 flex flex-col items-center lg:items-start text-center lg:text-left">
          <h1 className="text-[28px] leading-[36px] font-medium uppercase mb-6 tracking-[1px] text-black">
            YX1 EARPHONES
          </h1>

          <CustomButton
            text="See Product"
            border="#0E0E0E"
            onClick={() => console.log('See Product clicked')}
            hovercolor="#0E0E0E"
            link="/products/yx1"
          />
        </div>
      </section>

      <Footer1/>
      <Footer/>

</>
    )
}