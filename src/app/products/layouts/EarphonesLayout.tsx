// app/products/categories/layouts/EarphonesLayout.tsx
'use client';
import Header from '@/app/components/Header';
import Navbar from '@/app/components/Navbar';
import RepeatedFooter from '@/app/components/RepeatedFooter';
import Footer1 from '@/app/components/Footer1';
import Footer from '@/app/components/Footer';
import Product1 from '@/app/components/Product1';
import Product2 from '@/app/components/Product2';

export default function EarphonesLayout() {
  return (
      <>
          <section className=" bg-[#0E0E0E] text-white ">
               <div className="max-w-6xl mx-auto px-6 lg:px-18 xl:px-32">
             
              <Navbar/>
              <Header
              text='earphones'
              />
                  
               </div>
             </section>
         <div className="max-w-6xl mx-auto px-6 lg:px-18 xl:px-32">
             <Product1
             firsttext='new product'
             secondtext='YX1 WIRELESS'
             thirdtext='EARPHONES'
             fourthtext='Tailor your listening experience with bespoke dynamic drivers from the new YX1 Wireless Earphones. Enjoy incredible high-fidelity sound even in noisy environments with its active noise cancellation feature.'
             image='/image-removebg-preview(50).png'
              slug="yx1"
             />
         
            
          </div>
             <RepeatedFooter/>
             <Footer1/>
             <Footer/>
            
        </>
  );
}
