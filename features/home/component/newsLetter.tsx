"use client";

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, 
  faLeaf, 
  faTruck, 
  faTag, 
  faArrowRight, 
  faBell, 
  faMobileScreenButton, 
  faStar 
} from '@fortawesome/free-solid-svg-icons';
import { faApple, faGooglePlay } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope as faEnvelopeReg } from '@fortawesome/free-regular-svg-icons';

export default function NewsletterSection() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* الحاوية الخارجية */}
      <div className="bg-[#f0fdf9] rounded-2xl p-10 md:p-14 shadow-sm">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          
          {/* القسم الأيسر: النشرة الإخبارية */}
          <div className="flex-1 space-y-6">
            
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#00c853] rounded-xl flex items-center justify-center text-white text-xl">
                <FontAwesomeIcon icon={faEnvelopeReg} />
              </div>
              <div>
                <span className="text-xs font-bold text-[#00c853] uppercase tracking-wider">NEWSLETTER</span>
                <p className="text-xs text-gray-500">50,000+ subscribers</p>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-[#003d29] leading-tight">
              Get the Freshest Updates <br />
              <span className="text-primary-500">Delivered Free</span>
            </h1>
            
            <p className="text-lg text-gray-600 font-medium">
              Weekly recipes, seasonal offers & exclusive member perks.
            </p>
            
            <div className="flex flex-wrap gap-3 pt-3">
              <div className="flex items-center gap-2 rounded-full border border-gray-100 bg-white px-5 py-2.5 shadow-sm text-sm font-semibold text-gray-700">
                <FontAwesomeIcon icon={faLeaf} className="text-primary-500" />
                Fresh Picks Weekly
              </div>
              <div className="flex items-center gap-2 rounded-full border border-gray-100 bg-white px-5 py-2.5 shadow-sm text-sm font-semibold text-gray-700">
                <FontAwesomeIcon icon={faTruck} className="text-primary-500" />
                Free Delivery Codes
              </div>
              <div className="flex items-center gap-2 rounded-full border border-gray-100 bg-white px-5 py-2.5 shadow-sm text-sm font-semibold text-gray-700">
                <FontAwesomeIcon icon={faTag} className="text-primary-500" />
                Members-Only Deals
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch gap-4 pt-6 max-w-xl">
              <div className="relative flex-1">
                <input 
                  type="email" 
                  placeholder="you@example.com" 
                  className="w-full rounded-2xl border border-gray-100 bg-white p-5 text-lg font-medium text-gray-800 shadow-inner outline-none focus:border-[#00c853]"
                />
              </div>
              <button className="flex items-center justify-center gap-3 rounded-2xl bg-primary-500 px-8 py-5 text-lg font-bold text-white hover:bg-primary-400 transition-all active:scale-95">
                Subscribe <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>

            <p className="text-sm text-gray-400 pt-1">
              <FontAwesomeIcon icon={faBell} className="text-[#ffb13e] mr-2" />
              Unsubscribe anytime. No spam, ever.
            </p>
          </div>

          {/* القسم الأيمن: التطبيق */}
          <div className="w-full md:w-[380px] bg-[#1a202c] rounded-2xl p-10 flex flex-col items-center shadow-lg">
            
            <div className="w-full flex justify-center mb-10 text-[#00c853]">
               <div className="w-14 h-14 bg-[#2d3748] rounded-xl flex items-center justify-center text-[#ffb13e] text-2xl">
                <FontAwesomeIcon icon={faMobileScreenButton} />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white mb-4 text-center leading-tight">
              Shop Faster <br /> on Our App
            </h2>
            
            <p className="text-center text-sm text-gray-400 mb-10">
              Get app-exclusive deals & 15% off your first order.
            </p>
            
            <div className="w-full flex flex-col gap-4">
              <button className="w-full flex items-center gap-4 rounded-xl border border-gray-700 bg-[#2d3748] p-4 hover:bg-gray-700 transition-colors text-white text-left">
                <FontAwesomeIcon icon={faApple} className="text-3xl" />
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase">Download on</span>
                  <p className="text-xl font-bold leading-none">App Store</p>
                </div>
              </button>
              <button className="w-full flex items-center gap-4 rounded-xl border border-gray-700 bg-[#2d3748] p-4 hover:bg-gray-700 transition-colors text-white text-left">
                <FontAwesomeIcon icon={faGooglePlay} className="text-2xl" />
                <div>
                  <span className="text-[10px] text-gray-400 block uppercase">Get it on</span>
                  <p className="text-xl font-bold leading-none">Google Play</p>
                </div>
              </button>
            </div>

            <div className="flex items-center gap-2 mt-10">
              <div className="flex text-yellow-400 gap-1 text-[10px]">
                {[1, 2, 3, 4, 5].map((s) => (
                  <FontAwesomeIcon key={s} icon={faStar} />
                ))}
              </div>
              <span className="text-xs font-semibold text-gray-500 tracking-tight">
                4.9 • 100K+ downloads
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

