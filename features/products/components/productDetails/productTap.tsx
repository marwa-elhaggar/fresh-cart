"use client";

import React from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faBoxOpen, faStar, faTruckFast, faCheck,
    faRotateLeft, faShieldHalved
} from "@fortawesome/free-solid-svg-icons";

export default function ProductTabs({ product }: { product: any }) {
    return (
        <div className="container mx-auto mt-10 bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
            <Tabs.Root defaultValue="details">

                <Tabs.List className="flex bg-[#fcfcfc] border-b border-gray-100">
                    <Tabs.Trigger
                        value="details"
                        className="flex items-center gap-2 px-8 py-4 text-sm font-bold text-gray-400 border-b-2 border-transparent data-[state=active]:border-[#20a354] data-[state=active]:text-[#20a354] transition-all"
                    >
                        <FontAwesomeIcon icon={faBoxOpen} />
                        Product Details
                    </Tabs.Trigger>
                    <Tabs.Trigger
                        value="reviews"
                        className="flex items-center gap-2 px-8 py-4 text-sm font-bold text-gray-400 border-b-2 border-transparent data-[state=active]:border-[#20a354] data-[state=active]:text-[#20a354] transition-all"
                    >
                        <FontAwesomeIcon icon={faStar} />
                        Reviews ({product?.ratingsQuantity})
                    </Tabs.Trigger>
                    <Tabs.Trigger
                        value="shipping"
                        className="flex items-center gap-2 px-8 py-4 text-sm font-bold text-gray-400 border-b-2 border-transparent data-[state=active]:border-[#20a354] data-[state=active]:text-[#20a354] transition-all"
                    >
                        <FontAwesomeIcon icon={faTruckFast} />
                        Shipping & Returns
                    </Tabs.Trigger>
                </Tabs.List>


                <Tabs.Content value="details" className="p-8 outline-none">
                    <div className="space-y-8">
                        <div className="space-y-3">
                            <h3 className="text-xl font-black text-[#003d29]">About this Product</h3>
                            <p className="text-gray-500 leading-relaxed max-w-4xl">
                                {product?.description || "24.1 megapixel (aps-c) cmos sensor with iso 100-25600 (h: 51200) digic 8 image processor with auto lighting optimizer improved dual pixel cmos af..."}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-[#f9f9f9] rounded-2xl p-6">
                                <h4 className="font-bold text-[#003d29] mb-4 text-lg">Product Information</h4>
                                <div className="space-y-3">
                                    {[["Category", product?.category?.name], ["Brand", product?.brand?.name], ["Sold", product?.sold]].map(([label, val]) => (
                                        <div key={label} className="flex justify-between border-b border-gray-200 pb-2">
                                            <span className="text-gray-400 text-sm font-medium">{label}</span>
                                            <span className="font-bold text-[#003d29] text-sm">{val}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-[#f9f9f9] rounded-2xl p-6">
                                <h4 className="font-bold text-[#003d29] mb-4 text-lg">Key Features</h4>
                                <div className="grid grid-cols-1 gap-3">
                                    {["Premium Quality", "100% Authentic", "Secure Packaging", "Quality Tested"].map(item => (
                                        <div key={item} className="flex items-center gap-3 text-gray-700 font-bold text-sm">
                                            <FontAwesomeIcon icon={faCheck} className="text-[#20a354]" /> {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </Tabs.Content>


                <Tabs.Content value="reviews" className="p-8 outline-none">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="text-center px-10">
                            <h2 className="text-7xl font-black text-[#003d29]">4</h2>
                            <div className="flex text-yellow-400 gap-1 my-2">
                                {[1, 2, 3, 4].map(s => <FontAwesomeIcon key={s} icon={faStar} />)}
                                <FontAwesomeIcon icon={faStar} className="text-gray-200" />
                            </div>
                            <p className="text-xs text-gray-400 font-black">Based on {product?.ratingsQuantity} reviews</p>
                        </div>
                        <div className="flex-1 w-full space-y-3">
                            {[{ s: 5, p: "25%" }, { s: 4, p: "60%" }, { s: 3, p: "25%" }, { s: 2, p: "5%" }, { s: 1, p: "5%" }].map(r => (
                                <div key={r.s} className="flex items-center gap-4">
                                    <span className="text-xs font-bold text-gray-400 w-10">{r.s} star</span>
                                    <div className="flex-1 h-2 bg-gray-100 rounded-full"><div className="h-full bg-yellow-400" style={{ width: r.p }}></div></div>
                                    <span className="text-xs font-bold text-gray-400 w-10">{r.p}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </Tabs.Content>


                <Tabs.Content value="shipping" className="p-8 outline-none">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="bg-primary-100 rounded-3xl p-8 border border-[#e0f8e9]">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-[#20a354] rounded-full flex items-center justify-center text-white text-xl"><FontAwesomeIcon icon={faTruckFast} /></div>
                                <h4 className="text-xl font-black text-[#003d29]">Shipping Information</h4>
                            </div>
                            <div className="space-y-4">
                                {["Free shipping over $50", "3-5 business days delivery", "Express available", "Real-time tracking"].map(t => (
                                    <div key={t} className="flex items-center gap-3 text-sm font-bold text-gray-600"><FontAwesomeIcon icon={faCheck} className="text-[#20a354]" /> {t}</div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-primary-100 rounded-3xl p-8 border border-[#e0f8e9]">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-[#20a354] rounded-full flex items-center justify-center text-white text-xl"><FontAwesomeIcon icon={faRotateLeft} /></div>
                                <h4 className="text-xl font-black text-[#003d29]">Returns & Refunds</h4>
                            </div>
                            <div className="space-y-4">
                                {["30-day hassle-free", "Full refund available", "Free return shipping", "Easy online process"].map(t => (
                                    <div key={t} className="flex items-center gap-3 text-sm font-bold text-gray-600"><FontAwesomeIcon icon={faCheck} className="text-[#20a354]" /> {t}</div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="bg-[#f8fafc] rounded-2xl p-6 flex items-center gap-4 border border-gray-100">
                        <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500"><FontAwesomeIcon icon={faShieldHalved} /></div>
                        <div>
                            <p className="font-black text-[#003d29]">Buyer Protection Guarantee</p>
                            <p className="text-xs text-gray-400 font-medium">Get a full refund if your order doesn't arrive or isn't as described.</p>
                        </div>
                    </div>
                </Tabs.Content>
            </Tabs.Root>
        </div>
    );
}