"use client";

import React, { useEffect, useState, useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import ProductCard from "../productCard";
import { getProducts } from "../../actions/product.action";
import { Product } from "../../types/products.type";

import "swiper/css";
import "swiper/css/navigation";

export default function Recommend({ categoryName }: { categoryName: string }) {
    const [allProducts, setAllProducts] = useState<Product[]>([]);
    const [visibleCount, setVisibleCount] = useState(5);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await getProducts();
                setAllProducts(res.data || []);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProducts();
    }, [categoryName]);

    // 1. فلترة المنتجات بناءً على القسم أولاً
    const filteredProducts = useMemo(() => {
        return allProducts.filter(product => product.category.name === categoryName);
    }, [allProducts, categoryName]);

    // 2. اختيار العدد المطلوب عرضه فقط من المنتجات المفلترة
    const displayedProducts = filteredProducts.slice(0, visibleCount);

    const handleLoadMore = () => {
        setVisibleCount((prev) => prev + 5);
    };

    if (isLoading) return <div className="p-10 text-center">Loading...</div>;

    return (
        <div className="container mx-auto mt-16 px-4">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-1.5 h-8 bg-[#20a354] rounded-full"></div>
                    <h2 className="text-2xl font-black text-[#003d29]">
                        You May Also <span className="text-[#20a354]">Like</span>
                    </h2>
                </div>
                
                <div className="flex items-center gap-4">
                    {/* الزرار يظهر فقط لو فيه منتجات تانية في نفس القسم لسه معُرضتش */}
                    {visibleCount < filteredProducts.length && (
                        <button 
                            onClick={handleLoadMore}
                            className="bg-[#20a354] text-white px-5 py-2 rounded-full text-xs font-bold hover:bg-[#1a8c47] transition-all shadow-md active:scale-95"
                        >
                            Load More +5
                        </button>
                    )}

                    <div className="flex gap-2">
                        <button className="swiper-prev-btn w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center bg-white text-gray-400 hover:bg-[#20a354] hover:text-white transition-all shadow-sm">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
                        </button>
                        <button className="swiper-next-btn w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center bg-white text-gray-400 hover:bg-[#20a354] hover:text-white transition-all shadow-sm">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
                        </button>
                    </div>
                </div>
            </div>

            <Swiper
                modules={[Navigation]}
                spaceBetween={20}
                navigation={{
                    nextEl: ".swiper-next-btn",
                    prevEl: ".swiper-prev-btn",
                }}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 4 },
                    1280: { slidesPerView: 5 }, // عرض 5 منتجات بالضبط
                }}
                className=""
            >
                {displayedProducts.map((product) => (
                    <SwiperSlide key={product._id}>
                        <ProductCard product={product} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}