import React from 'react';
import Image from 'next/image'; // Assuming Next.js, use <img> if CRA
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBagShopping, faTruck, faUndo, faShieldAlt, faLock } from '@fortawesome/free-solid-svg-icons';
import { UseFormHandleSubmit } from 'react-hook-form';
import { CheckOutSchemaType } from '../schema/checkOut.schema';
import { useSelector } from 'react-redux';
import { AppState } from '@/store/store';
// بيانات وهمية تحاكي الداتا الآتية من الكارت

 
  

interface OrderSummaryProps {
handleSubmit: UseFormHandleSubmit<CheckOutSchemaType>,
onSubmit: (data: CheckOutSchemaType) => void,
}

const OrderSummary = ({handleSubmit,onSubmit}: OrderSummaryProps) => {
  const cartItems = useSelector((appState: AppState) => appState.cart.products);
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.count), 0);
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.count, 0);

  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100 font-sans md:sticky md:top-24 h-fit">
      
      {/* Header Section */}
      <div className="bg-[#1a8c47] p-5 text-white">
        <div className="flex items-center gap-3 mb-1">
          <FontAwesomeIcon icon={faBagShopping} className="text-xl" />
          <h2 className="text-xl font-bold">Order Summary</h2>
        </div>
        <p className="text-sm opacity-90 ml-8">{totalItemsCount} items in your cart</p>
      </div>

      <div className="p-6">
        {/* Scrollable Products List */}
        <div className="space-y-4 max-h-[280px] overflow-y-auto pr-2 mb-6 -mr-2 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
          {cartItems.map((item) => (
            <div key={item._id} className="flex items-center gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
              {/* Product Image */}
              <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden  relative border border-gray-100">
                <Image 
                  src={item.product.imageCover} 
                  alt={item.product.title}
                  fill
                  className="object-contain p-1.5"
                />
              </div>
              
              {/* Product Details */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-[#003d29] text-sm line-clamp-2 leading-tight mb-1">{item.product.title}</h3>
                <p className="text-xs text-gray-400 mb-1.5">{item.product.category.name}</p>
                <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-gray-500 font-medium">
                        {item.count} x <span className="font-bold text-[#003d29] text-sm">{item.price} EGP</span>
                    </p>
                    <p className="font-black text-[#003d29] text-base whitespace-nowrap">
                        {item.price * item.count} <span className="text-[10px] font-bold">EGP</span>
                    </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Rows */}
        <div className="space-y-4 mb-6 pt-2">
          <div className="flex justify-between items-center text-gray-600">
            <span className="text-base font-medium">Subtotal</span>
            <span className="font-bold text-gray-800 text-lg">{subtotal.toLocaleString()} EGP</span>
          </div>
          <div className="flex justify-between items-center text-gray-600">
            <span className="text-base font-medium">Shipping</span>
            <span className="text-[#20a354] font-bold text-base uppercase">Free</span>
          </div>
        </div>

        <div className="h-px bg-gray-100 border-t border-dashed border-gray-300 mb-6"></div>

        {/* Total */}
        <div className="flex justify-between items-end mb-8">
          <span className="text-2xl font-black text-gray-900">Total</span>
          <div className="text-right">
             <span className="text-4xl font-black text-gray-950">{subtotal.toLocaleString()}</span>
             <span className="text-sm font-bold text-gray-500 ml-1 uppercase">Egp</span>
          </div>
        </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Place Order Button */}
        <button type='submit' className="w-full bg-[#1a8c47] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-md hover:bg-[#146e38] transition-all active:scale-[0.98] mb-6">
          <FontAwesomeIcon icon={faLock} size="sm" />
          Place Order
        </button>
      </form>

        {/* Trust Badges */}
        <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold text-gray-500 pt-2">
            <div className="flex flex-col items-center gap-1.5">
                <FontAwesomeIcon icon={faShieldAlt} className="text-[#20a354] text-base" />
                Secure
            </div>
            <div className="flex flex-col items-center gap-1.5">
                <FontAwesomeIcon icon={faTruck} className="text-[#3b82f6] text-base" />
                Fast Delivery
            </div>
            <div className="flex flex-col items-center gap-1.5">
                <FontAwesomeIcon icon={faUndo} className="text-[#f97316] text-base" />
                Easy Returns
            </div>
        </div>

      </div>
    </div>
  );
};

export default OrderSummary;