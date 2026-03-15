"use client";
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faLock, faShieldHalved, faCheck, faEye, faEyeSlash, faEnvelope 
} from '@fortawesome/free-solid-svg-icons';
import {toast} from 'react-toastify';
import resetPasswordAction from '../server/resetPassword.action';

const schema = z.object({
  newPassword: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string()
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export default function ResetPasswordPage() {
     
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || ""; // سحب الإيميل من الـ URL
  console.log("Current Email in URL:", searchParams.get('email'));
  
  
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: any) => {
    if (!email) {
      toast.error("Email is missing. Please start over.");
      return;
    }

    const result = await resetPasswordAction({ email, newPassword: data.newPassword });
    if (result.success) {
      toast.success("Password Updated Successfully!");
      router.push('/login');
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4 font-sans text-[#1f2937]">
      <div className="max-w-5xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[650px]">
        
        {/* Left Side (Illustration) - نفس التصميم لتوحيد الـ Branding */}
        <div className="hidden md:flex md:w-1/2 bg-primary-100 p-12 flex-col justify-center items-center relative">
          <div className="relative z-10 w-full max-w-[320px] aspect-video bg-white/40 backdrop-blur-lg border border-white/40 rounded-2xl shadow-xl flex items-center justify-center">
             <div className="bg-white w-24 h-24 rounded-2xl shadow-2xl flex items-center justify-center text-[#10b981]">
                <FontAwesomeIcon icon={faLock} size="3x" />
             </div>
             {/* Slider Dots - النقطة الأخيرة منورة */}
             <div className="absolute bottom-6 flex gap-2">
                <div className="w-2 h-2 rounded-full bg-green-200" />
                <div className="w-2 h-2 rounded-full bg-green-200" />
                <div className="w-6 h-2 rounded-full bg-[#10b981]" />
             </div>
          </div>
          <div className="mt-10 text-center z-10">
            <h2 className="text-3xl font-extrabold mb-4">Reset Your Password</h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">Your security is our priority. Set a new password to keep your account safe.</p>
            <div className="flex gap-4 text-xs font-bold text-[#10b981] justify-center">
              <span><FontAwesomeIcon icon={faEnvelope} className="mr-1"/> Email Verification</span>
              <span><FontAwesomeIcon icon={faShieldHalved} className="mr-1"/> Secure Reset</span>
              <span><FontAwesomeIcon icon={faLock} className="mr-1"/> Encrypted</span>
            </div>
          </div>
        </div>

        {/* Right Side (Form) */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-black text-[#059669] mb-4">FreshCart</h1>
            <h2 className="text-2xl font-bold mb-1">Create New Password</h2>
            <p className="text-gray-400 text-sm">Your new password must be different from previous passwords</p>
          </div>

          {/* Stepper - All steps green or success icons */}
          <div className="flex items-center justify-center mb-10 relative w-full max-w-[240px] mx-auto">
             <div className="absolute top-1/2 left-0 w-full h-px bg-[#10b981]" />
             <div className="relative z-10 w-10 h-10 rounded-full bg-[#10b981] text-white flex items-center justify-center shadow-lg border-2 border-white">
                <FontAwesomeIcon icon={faCheck} size="sm" />
             </div>
             <div className="flex-1" />
             <div className="relative z-10 w-10 h-10 rounded-full bg-[#10b981] text-white flex items-center justify-center shadow-lg border-2 border-white">
                <FontAwesomeIcon icon={faCheck} size="sm" />
             </div>
             <div className="flex-1" />
             <div className="relative z-10 w-12 h-12 rounded-full bg-[#10b981] text-white flex items-center justify-center shadow-xl border-4 border-white">
                <FontAwesomeIcon icon={faLock} />
             </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* New Password */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 ml-1">New Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                  <FontAwesomeIcon icon={faLock} size="sm" />
                </span>
                <input
                  {...register("newPassword")}
                  type={showPass ? "text" : "password"}
                  placeholder="Enter new password"
                  className="w-full pl-10 pr-10 py-3.5 bg-white border border-gray-100 rounded-2xl outline-none focus:border-[#10b981] transition-all text-sm"
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-300">
                  <FontAwesomeIcon icon={showPass ? faEyeSlash : faEye} size="xs" />
                </button>
              </div>
              {errors.newPassword && <p className="text-red-500 text-[10px] ml-2">{errors.newPassword.message as string}</p>}
            </div>

            {/* Confirm Password */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 ml-1">Confirm Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                  <FontAwesomeIcon icon={faLock} size="sm" />
                </span>
                <input
                  {...register("confirmPassword")}
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm new password"
                  className="w-full pl-10 pr-10 py-3.5 bg-white border border-gray-100 rounded-2xl outline-none focus:border-[#10b981] transition-all text-sm"
                />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-300">
                  <FontAwesomeIcon icon={showConfirm ? faEyeSlash : faEye} size="xs" />
                </button>
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-[10px] ml-2">{errors.confirmPassword.message as string}</p>}
            </div>

            <button
              disabled={isSubmitting}
              className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-green-100 mt-4 active:scale-[0.98]"
            >
              {isSubmitting ? "Updating..." : "Reset Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}