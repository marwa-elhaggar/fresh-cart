"use client";
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEnvelope, 
  faLock, 
  faShieldHalved, 
  faArrowLeft, 
  faKey 
} from '@fortawesome/free-solid-svg-icons';
import forgetPasswordAction from '../server/forget-password';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

// Validation Schema
const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export default function ForgotPasswordPage() {
    const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: any) => {
    console.log("Submit to API:", data);
    const res = await forgetPasswordAction(data);
    if(res.success){
        toast.success(res.message);
        router.push(`/verify-reset-code?email=${encodeURIComponent(data.email)}`);
      
    }else{
        toast.error(res.errors?.email);

      
    }
    console.log("API Response:", res);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4 font-sans">
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[650px]">
        
        
        <div className="hidden md:flex md:w-1/2 bg-primary-100 p-12 flex-col justify-center items-center relative overflow-hidden">
          
          <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-green-100 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-green-200 rounded-full blur-3xl opacity-40" />

          
          <div className="relative z-10 w-full max-w-[320px] aspect-video bg-white/40 backdrop-blur-lg border border-white/40 rounded-2xl shadow-xl flex items-center justify-center">
             {/* Floating Icons */}
             <div className="absolute top-10 left-6 bg-white w-12 h-12 rounded-2xl shadow-lg flex items-center justify-center text-[#10b981] -rotate-12">
                <FontAwesomeIcon icon={faEnvelope} size="lg" />
             </div>
             
             <div className="bg-white w-24 h-24 rounded-xl shadow-2xl flex items-center justify-center text-[#10b981] relative z-20">
                <FontAwesomeIcon icon={faLock} size="3x" />
             </div>

             <div className="absolute top-12 right-6 bg-white w-12 h-12 rounded-2xl shadow-lg flex items-center justify-center text-[#10b981] rotate-12">
                <FontAwesomeIcon icon={faShieldHalved} size="lg" />
             </div>

             
             <div className="absolute bottom-6 flex gap-2">
                <div className="w-2 h-2 rounded-full bg-green-200" />
                <div className="w-6 h-2 rounded-full bg-[#10b981]" />
                <div className="w-2 h-2 rounded-full bg-green-200" />
             </div>
          </div>

          <div className="mt-10 text-center z-10">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-4">Reset Your Password</h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Don't worry, it happens to the best of us. We'll help you get back into your account in no time.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-gray-600">
              <span className="flex items-center gap-2"><FontAwesomeIcon icon={faEnvelope} className="text-[#10b981]"/> Email Verification</span>
              <span className="flex items-center gap-2"><FontAwesomeIcon icon={faShieldHalved} className="text-[#10b981]"/> Secure Reset</span>
              <span className="flex items-center gap-2"><FontAwesomeIcon icon={faLock} className="text-[#10b981]"/> Encrypted</span>
            </div>
          </div>
        </div>

        {/* Right Side: Form Section */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-black text-[#059669] mb-4">FreshCart</h1>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Forgot Password?</h2>
            <p className="text-gray-500 font-medium">No worries, we'll send you a reset code</p>
          </div>

          
          <div className="flex items-center justify-center mb-12 relative w-full max-w-[280px] mx-auto">
             
             <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-100 " />
             
             
             <div className="relative z-10 w-12 h-12 rounded-full bg-[#10b981] text-white flex items-center justify-center shadow-lg shadow-green-200 border-4 border-white">
                <FontAwesomeIcon icon={faEnvelope} />
             </div>
             <div className="flex-1" />
             
             <div className="relative z-10 w-12 h-12 rounded-full bg-gray-50 text-gray-300 flex items-center justify-center border-2 border-gray-100">
                <FontAwesomeIcon icon={faKey} />
             </div>
             <div className="flex-1" />
             
             <div className="relative z-10 w-12 h-12 rounded-full bg-gray-50 text-gray-300 flex items-center justify-center border-2 border-gray-100">
                <FontAwesomeIcon icon={faLock} />
             </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 group-focus-within:text-[#10b981] transition-colors">
                  <FontAwesomeIcon icon={faEnvelope} />
                </span>
                <input
                  {...register("email")}
                  type="email"
                  placeholder="Enter your email address"
                  className={`w-full pl-12 pr-4 py-4 bg-white border-2 ${errors.email ? 'border-red-400 focus:border-red-500' : 'border-gray-100 focus:border-[#10b981]'} rounded-2xl outline-none transition-all text-gray-700 placeholder:text-gray-300`}
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs font-medium ml-2">{errors.email.message as string}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-green-100 active:scale-[0.97] disabled:opacity-70"
            >
              {isSubmitting ? "Processing..." : "Send Reset Code"}
            </button>

            <div className="flex flex-col gap-4 mt-8">
              <button 
                type="button" 
                className="text-sm font-bold text-gray-600 hover:text-[#10b981] flex items-center justify-center gap-2 transition-colors"
              >
                <FontAwesomeIcon icon={faArrowLeft} /> Back to Sign In
              </button>
              
              <p className="text-sm text-center text-gray-500 font-medium">
                Remember your password? <button type="button" className="text-[#10b981] font-extrabold hover:underline">Sign In</button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}