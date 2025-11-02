// app/products/categories/layouts/SpeakersLayout.tsx
'use client';
import Image from 'next/image';
import CustomButton from "../../components/Button";
import Header from '@/app/components/Header';
import Navbar from '@/app/components/Navbar';
import RepeatedFooter from '@/app/components/RepeatedFooter';
import Footer1 from '@/app/components/Footer1';
import Footer from '@/app/components/Footer';
import Product1 from '@/app/components/Product1';
import Product2 from '@/app/components/Product2';

export default function SpeakersLayout() {
  return (
    <>
      <section className=" bg-[#0E0E0E] text-white ">
           <div className="max-w-6xl mx-auto px-6 lg:px-18 xl:px-32">
         
          <Navbar/>
          <Header
          text='speakers'
          />
              
           </div>
         </section>
     <div className="max-w-6xl mx-auto px-6 lg:px-18 xl:px-32">
         <Product1
         firsttext='new product'
         secondtext='ZX9'
         thirdtext='SPEAKER'
         fourthtext='Upgrade your sound system with the all new ZX9 active speaker. It’s a bookshelf speaker system that offers truly wireless connectivity -- creating new possibilities for more pleasing and practical audio setups.'
         image='/image-removebg-preview(38).png'
         slug="zx9"
         />
     
          <Product2
         secondtext='ZX7'
         thirdtext='SPEAKER'
         fourthtext='Stream high quality sound wirelessly with minimal loss. The ZX7 bookshelf speaker uses high-end audiophile components that represents the top of the line powered speakers for home or studio use.'
         image='/image-removebg-preview(49).png'
         slug="zx7"
         />
     
        
      </div>
         <RepeatedFooter/>
         <Footer1/>
         <Footer/>
        
    </>
  );
}
