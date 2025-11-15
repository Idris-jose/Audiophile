// app/products/categories/layouts/HeadphonesLayout.tsx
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
export default function HeadphonesLayout() {
  return (
    <section className=''>
    <section className=" bg-[#0E0E0E] text-white ">
      <div className="max-w-6xl mx-auto px-6 lg:px-18 xl:px-32">
    
     <Navbar/>
     <Header
     text='headphones'
     />
         
      </div>
    </section>
<div className="max-w-6xl mx-auto px-6 lg:px-18 xl:px-32">
    <Product1
    firsttext='new product'
    secondtext='XX99-Mark-II'
    thirdtext='Headphones'
    fourthtext='The new XX99 Mark II headphones is the pinnacle of pristine audio. It redefines your premium headphone experience by reproducing the balanced depth and precision of studio-quality sound.'
    image='/image-removebg-preview(47).png'
    slug="xx99-mark-ii"
    />

     <Product2
    secondtext='XX99-Mark-I'
    thirdtext='Headphones'
    fourthtext='As the gold standard for headphones, the classic XX99 Mark I offers detailed and accurate audio reproduction for audiophiles, mixing engineers, and music aficionados alike in studios and on the go.'
    image='/image-removebg-preview(42).png'
    slug="xx99-mark-i"
    />

    <Product1
    secondtext='XX59'
    thirdtext='Headphones'
    fourthtext='Enjoy your audio almost anywhere and customize it to your specific tastes with the XX59 headphones. The stylish yet durable versatile wireless headset is a brilliant companion at home or on the move.'
    image='/image-removebg-preview(48).png'
    slug="xx59"
    />

 </div>
    <RepeatedFooter/>
    <Footer1/>
    <Footer/>
   
    </section>
  );
}
