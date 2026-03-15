"use client";
import { useState } from 'react';
import homeSlider1 from '@/assets/images/home-slider-1.png';
// استورد صور تانية هنا لو عندك
// import homeSlider2 from '@/assets/images/home-slider-2.png'; 

import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import Link from 'next/link';

// Swiper CSS
import 'swiper/css';
import 'swiper/css/pagination';

export default function Slider() {
    // Refs للأزرار المخصصة باستخدام State لضمان الربط
    const [prevEl, setPrevEl] = useState<HTMLButtonElement | null>(null);
    const [nextEl, setNextEl] = useState<HTMLButtonElement | null>(null);

    return (
        <div className="relative group w-full overflow-hidden rounded-xl">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                slidesPerView={1}
                spaceBetween={0}
                loop={true}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                navigation={{
                    prevEl,
                    nextEl,
                }}
                className="mySwiper h-[400px]"
            >
                
                <SwiperSlide>
                    <div
                        style={{
                            backgroundImage: `url(${homeSlider1.src})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                        className='h-full w-full flex items-center'
                    >
                        <div className='w-full h-full bg-linear-gradient-to-r from-green-600/90 to-transparent flex items-center'>
                            <div className='container mx-auto px-12 text-white'>
                                <h2 className="text-4xl font-bold mb-4 max-w-md leading-tight">
                                    Fresh Products Delivered To Your Door
                                </h2>
                                <p className="text-xl mb-8 opacity-90">Get 20% off on your first order</p>
                                <div className='flex gap-4 '>
                                    <Link href="/products" className="px-8 py-2 bg-white text-green-600 font-bold rounded-lg hover:bg-green-50 transition-colors ">
                                       shop now
                                    </Link>
                                    <Link href="/deals" className="px-8 py-2 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                                      view deals
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

             
                <SwiperSlide>
                    <div
                        style={{
                            backgroundImage: `url(${homeSlider1.src})`, 
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                        className='h-full w-full flex items-center'
                    >
                        <div className='w-full h-full bg-linear-to-r from-green-600/90 to-transparent flex items-center'>
                            <div className='container mx-auto px-12 text-white'>
                                <h2 className="text-4xl font-bold mb-4 max-w-md leading-tight">
                                    Premium Quality Guaranteed


                                </h2>
                                <p className="text-xl mb-8 opacity-90">Premium Quality Guaranteed
                                    Fresh from farm to your table


                                </p>
                                <div className='flex gap-4 '>
                                    <Link href="/products" className="px-8 py-2 bg-white text-violet-600 font-bold rounded-lg hover:bg-green-50 transition-colors ">
                                       shop now
                                    </Link>
                                    <Link href="/deals" className="px-8 py-2 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                                       learn more 
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>

    
                <SwiperSlide>
                    <div
                        style={{
                            backgroundImage: `url(${homeSlider1.src})`, 
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                        }}
                        className='h-full w-full flex items-center'
                    >
                        <div className='w-full h-full bg-linear-to-r from-green-600/90 to-transparent flex items-center'>
                            <div className='container mx-auto px-12 text-white'>
                                <h2 className="text-4xl font-bold mb-4 max-w-md leading-tight">
                                    Fast & free delivery
                                </h2>
                                <p className="text-xl mb-8 opacity-90">same day delivery available</p>
                                 <div className='flex gap-4 '>
                                    <Link href="/products" className="px-8 py-2 bg-white text-violet-600 font-bold rounded-lg hover:bg-green-50 transition-colors ">
                                      order now
                                    </Link>
                                    <Link href="/deals" className="px-8 py-2 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                                       delivery info
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>

            
            <button
                ref={(node) => setPrevEl(node)}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 hover:bg-white hover:text-green-600 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 border border-white/30"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
            </button>

            <button
                ref={(node) => setNextEl(node)}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white/20 hover:bg-white hover:text-green-600 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 opacity-0 group-hover:opacity-100 border border-white/30"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
            </button>
        </div>
    );
}