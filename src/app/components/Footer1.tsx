import Image from "next/image"

export default function Footer1(){
    return(
        <section className="max-w-12xl mt-30 mx-auto px-6 lg:px-18 xl:px-32 flex flex-col lg:flex-row items-center gap-8 justify-between mb-12" >
            <div className="max-w-md">
                <h1 className="uppercase text-[40px] leading-[44px] mb-6">Bringing you the <br></br><span className="text-[#D87D4A]">best</span> audio gear</h1>
                <p className="leading-[25px] text-[15px] font-extralight">Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.</p>
            </div>
            <div>
                <Image src="/Bitmap (4).png" alt="footer image" width={540} height={588} className="object-contain rounded"/>
            </div>

        </section>
    )
}