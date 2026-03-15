"use client"

import React, { useState } from 'react';
import ShippingAddress from '../components/shippingAddress'; // اتأكدي من مسارات الملفات
import PaymentMethod from '../components/paymentMethod';     // اتأكدي من مسارات الملفات
import OrderSummary from '../components/orderSammary';       // اتأكدي من مسارات الملفات
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkOutSchema, CheckOutSchemaType } from '../schema/checkOut.schema';
import { toast } from 'react-toastify';
import { createCashOrderAction, createOnlineOrderAction } from '../actions/checkOut.action';
import { useSelector } from 'react-redux';
import { AppState } from '@/store/store';
import { useRouter } from 'next/navigation';

const CheckoutScreen = () => {
    const router = useRouter();
    const cartId = useSelector((appState: AppState) => appState.cart.cartId);
    const [selectedMethod, setSelectedMethod] = useState<'cash' | 'card'>('cash');
    const { register, handleSubmit, formState: { errors }, reset
    } = useForm({
        defaultValues: {
            city: "",
            details: "",
            phone: ""
        },
        resolver: zodResolver(checkOutSchema),

    })

    const onSubmit: SubmitHandler<CheckOutSchemaType> = async (data: CheckOutSchemaType) => {
        if (!cartId) {
            toast.error("Cart is empty");
            return;
        }
        if (selectedMethod === 'cash') {
            try {
                const res = await createCashOrderAction({ cartId, shippingAddress: data });


                toast.success("Order created successfully");
                reset();
                console.log(res);
                if (res.status === 'success') {
                    
                    setTimeout(() => {
                        router.push('/orders');
                    }, 2000);
                }
            } catch (error) {
                console.log(error);
            }


        } else {
            try {
                const res = await createOnlineOrderAction({ cartId, shippingAddress: data });

            toast.success("Order created successfully");
            reset();
            console.log(res);
            // if (res.status === 'success') {
            //     setTimeout(() => {
            //         location.href = res.session.url;

            //     }, 2000);
            // }

            } catch (error) {
                console.log(error);
            }
        }
    }

    return (
        <div className="bg-[#f9fafb] min-h-screen font-sans">
            <div className="container mx-auto px-4 py-12 max-w-7xl">

                {/* Page Title (اختياري، مش موجود في الصور بس عشان الشكل العام) */}
                {/* <h1 className="text-3xl font-extrabold text-[#003d29] mb-10">Checkout</h1> */}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                    {/* Left Side: Forms - Column span 8 on Large Screens */}
                    <div className="lg:col-span-8 space-y-10">
                        {/* 1. Shipping Address Component */}
                        <ShippingAddress register={register} handleSubmit={handleSubmit} errors={errors} />

                        {/* 2. Payment Method Component */}
                        <PaymentMethod selectedMethod={selectedMethod} setSelectedMethod={setSelectedMethod} />
                    </div>

                    {/* Right Side: Order Summary - Column span 4 on Large Screens */}
                    <div className="lg:col-span-4 w-full">
                        {/* 3. Order Summary Component */}
                        <OrderSummary handleSubmit={handleSubmit} onSubmit={onSubmit} />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default CheckoutScreen;