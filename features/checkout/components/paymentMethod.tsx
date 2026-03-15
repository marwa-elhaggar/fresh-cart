
"use client"
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCreditCard, 
  faMoneyBillWave, 
  faShieldAlt, 
  faCheckCircle 
} from "@fortawesome/free-solid-svg-icons";
import { 
  faCcVisa, 
  faCcMastercard, 
  faCcAmex 
} from "@fortawesome/free-brands-svg-icons";

const PaymentMethod = ({selectedMethod,setSelectedMethod}: {selectedMethod: 'cash' | 'card',setSelectedMethod: (method: 'cash' | 'card') => void}) => {
  // الحالة لتخزين وسيلة الدفع المختارة (Default: cash)
 

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-[#1a8c47] p-5 text-white flex items-center gap-3">
        <FontAwesomeIcon icon={faCreditCard} className="text-xl" />
        <div>
          <h2 className="text-xl font-bold">Payment Method</h2>
          <p className="text-sm opacity-90">Choose how you'd like to pay</p>
        </div>
      </div>

      <div className="p-6 space-y-4">
        
        {/* Cash on Delivery */}
        <div 
          onClick={() => setSelectedMethod('cash')}
          className={`border-2 rounded-2xl p-5 flex items-center gap-4 cursor-pointer relative transition-all ${
            selectedMethod === 'cash' 
            ? 'border-primary-500 bg-primary-100' 
            : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center  shadow-md transition-all ${
            selectedMethod === 'cash' ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-400'
          }`}>
            <FontAwesomeIcon icon={faMoneyBillWave} className="text-2xl" />
          </div>
          <div className="flex-1">
            <h3 className={`font-bold text-lg ${selectedMethod === 'cash' ? 'text-[#003d29]' : 'text-gray-800'}`}>
              Cash on Delivery
            </h3>
            <p className={`text-sm ${selectedMethod === 'cash' ? 'text-gray-600' : 'text-gray-500'}`}>
              Pay when your order arrives at your doorstep
            </p>
          </div>
          <div className="flex items-center justify-center">
            {selectedMethod === 'cash' ? (
              <FontAwesomeIcon icon={faCheckCircle} className="text-[#20a354] text-2xl" />
            ) : (
              <div className="w-6 h-6 border-2 border-gray-200 rounded-full"></div>
            )}
          </div>
        </div>

        {/* Pay Online (Stripe) */}
        <div 
          onClick={() => setSelectedMethod('card')}
          className={`border-2 rounded-2xl p-5 flex items-center gap-4 cursor-pointer relative transition-all ${
            selectedMethod === 'card' 
            ? 'border-[#20a354] bg-primary-light' 
            : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center  shadow-md transition-all ${
            selectedMethod === 'card' ? 'bg-[#20a354] text-white' : 'bg-gray-100 text-gray-400'
          }`}>
            <FontAwesomeIcon icon={faCreditCard} className="text-2xl" />
          </div>
          <div className="flex-1">
            <h3 className={`font-bold text-lg ${selectedMethod === 'card' ? 'text-[#003d29]' : 'text-gray-800'}`}>
              Pay Online
            </h3>
            <p className={`text-sm ${selectedMethod === 'card' ? 'text-gray-600' : 'text-gray-500'}`}>
              Secure payment with Credit/Debit Card via Stripe
            </p>
            <div className={`flex items-center gap-1.5 mt-2 ${selectedMethod === 'card' ? 'text-[#20a354]' : 'text-gray-400'}`}>
              <FontAwesomeIcon icon={faCcVisa} size="lg" />
              <FontAwesomeIcon icon={faCcMastercard} size="lg" />
              <FontAwesomeIcon icon={faCcAmex} size="lg" />
            </div>
          </div>
          <div className="flex items-center justify-center">
            {selectedMethod === 'card' ? (
              <FontAwesomeIcon icon={faCheckCircle} className="text-[#20a354] text-2xl" />
            ) : (
              <div className="w-6 h-6 border-2 border-gray-200 rounded-full"></div>
            )}
          </div>
        </div>

        {/* Secure Note */}
        <div className="bg-[#f9fafb] border border-gray-100 rounded-xl p-4 flex items-center gap-3 text-gray-600 mt-6">
          <div className="bg-primary-100 w-10 h-10 rounded-full flex items-center justify-center text-primary-dark">
             <FontAwesomeIcon icon={faShieldAlt} />
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 text-sm">Secure & Encrypted</h4>
            <p className="text-xs text-gray-500">Your payment info is protected with 256-bit SSL encryption</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethod;