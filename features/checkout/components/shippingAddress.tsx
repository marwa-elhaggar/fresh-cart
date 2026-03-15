"use client"

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faInfoCircle, faCity, faMapMarkerAlt, faPhone } from '@fortawesome/free-solid-svg-icons';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkOutSchema } from '../schema/checkOut.schema';
import { UseFormRegister, UseFormHandleSubmit, FieldError } from 'react-hook-form';
import { CheckOutSchemaType } from '../schema/checkOut.schema';


interface ShippingAddressProps {
    register: UseFormRegister<CheckOutSchemaType>,
    handleSubmit: UseFormHandleSubmit<CheckOutSchemaType>,
    errors: any,
}
const ShippingAddress = ({register,handleSubmit,errors}:ShippingAddressProps) => {
   
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Header */}
            <div className="bg-[#1a8c47] p-5 text-white flex items-center gap-3">
                <FontAwesomeIcon icon={faHome} className="text-xl" />
                <div>
                    <h2 className="text-xl font-bold">Shipping Address</h2>
                    <p className="text-sm opacity-90">Where should we deliver your order?</p>
                </div>
            </div>

            <div className="p-6 space-y-6">
                {/* Info Alert */}
                <div className="bg-[#f0f9ff] border border-[#b3e0ff] rounded-xl p-4 flex items-start gap-3 text-[#026aa2]">
                    <FontAwesomeIcon icon={faInfoCircle} className="mt-1 text-blue-500" />
                    <div>
                        <h4 className="font-bold text-sm">Delivery Information</h4>
                        <p className="text-xs">Please ensure your address is accurate for smooth delivery</p>
                    </div>
                </div>

                {/* Input Fields */}
                <form className="space-y-4" onSubmit={handleSubmit(data => console.log(data))}>
                    {/* City */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">City <span className="text-red-500">*</span></label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                <FontAwesomeIcon icon={faCity} size="sm" />
                            </div>
                            <input
                                type="text"
                                placeholder="e.g. Cairo, Alexandria, Giza"
                                className="w-full px-4 py-3 pl-11 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-200 focus:border-[#20a354] transition-all placeholder:text-gray-300 text-sm"
                                {...register("city")}
                            />
                            {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
                        </div>
                    </div>

                    {/* Street Address */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Street Address <span className="text-red-500">*</span></label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                <FontAwesomeIcon icon={faMapMarkerAlt} size="sm" />
                            </div>  
                            <input
                                type="text"
                                placeholder="Street name, building number, floor, apartment..."
                                className="w-full px-4 py-3 pl-11 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-200 focus:border-[#20a354] transition-all placeholder:text-gray-300 text-sm"
                                {...register("details")}
                            />
                            {errors.details && <p className="text-red-500 text-sm">{errors.details.message}</p>}
                        </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number <span className="text-red-500">*</span></label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                <FontAwesomeIcon icon={faPhone} size="sm" />
                            </div>
                            <input
                                type="tel"
                                placeholder="01xxxxxxxxx"
                                className="w-full px-4 py-3 pl-11 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-200 focus:border-[#20a354] transition-all placeholder:text-gray-300 text-sm"
                                {...register("phone")}
                            />
                            {errors.phone && <p className="text-red-500 text-sm">{errors.phone.message}</p>}
                        </div>
                        <p className="text-right text-xs text-gray-400 mt-1">Egyptian numbers only</p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ShippingAddress;