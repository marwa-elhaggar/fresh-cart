'use client'
import forgetPasswordAction from "../server/forget-password";
import { toast } from "react-toastify";
import verifyCodeAction from "@/features/auth/server/verify-code.action";
import { verifyCodeSchema } from "@/schemas/verify-reset";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useSearchParams } from 'next/navigation';
import { faEnvelope, faShieldHalved, faLock, faArrowLeft, faCheck, faKey } from "@fortawesome/free-solid-svg-icons";
import { email } from "zod";
export default function VerifyResetScreen() {
    const searchParams = useSearchParams();
    const email = searchParams.get('email') || "your email";
    
    const router = useRouter();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(verifyCodeSchema),
    });

    const onSubmit = async (data: { resetCode: string }) => {
        const result = await verifyCodeAction(data);
        if (result.success) {
            toast.success("Code Verified!");
            const targetUrl = `/reset-password?email=${encodeURIComponent(email)}`;
            // router.push('/reset-password');
            //  router.push(`/reset-password?email=${encodeURIComponent(email)}`);
            setTimeout(()=>{
                router.push(targetUrl);
            },2000)
        } else {
            toast.error(result.message);
        }
    };
    return (
        <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center p-4 font-sans text-[#1f2937]">
            <div className="max-w-5xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[650px]">

                {/* Left Side (Illustration) */}
                <div className="hidden md:flex md:w-1/2 bg-primary-100 p-12 flex-col justify-center items-center relative">
                    <div className="relative z-10 w-full max-w-[320px] aspect-video bg-white/40 backdrop-blur-lg border border-white/40 rounded-2xl shadow-xl flex items-center justify-center">
                        <div className="bg-white w-24 h-24 rounded-2xl shadow-2xl flex items-center justify-center text-[#10b981]">
                            <FontAwesomeIcon icon={faLock} size="3x" />
                        </div>
                        {/* Floating Icons */}
                        <div className="absolute top-10 left-6 bg-white w-10 h-10 rounded-xl shadow-md flex items-center justify-center text-[#10b981] -rotate-12 opacity-80">
                            <FontAwesomeIcon icon={faEnvelope} />
                        </div>
                        <div className="absolute top-12 right-6 bg-white w-10 h-10 rounded-xl shadow-md flex items-center justify-center text-[#10b981] rotate-12 opacity-80">
                            <FontAwesomeIcon icon={faShieldHalved} />
                        </div>
                        {/* Slider Dots */}
                        <div className="absolute bottom-6 flex gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-200" />
                            <div className="w-6 h-2 rounded-full bg-[#10b981]" />
                            <div className="w-2 h-2 rounded-full bg-green-200" />
                        </div>
                    </div>
                    <div className="mt-10 text-center z-10">
                        <h2 className="text-3xl font-extrabold mb-4">Reset Your Password</h2>
                        <p className="text-gray-500 text-lg leading-relaxed mb-6">Don't worry, it happens to the best of us.</p>
                        <div className="flex gap-4 text-xs font-bold text-[#10b981] justify-center">
                            <span><FontAwesomeIcon icon={faEnvelope} className="mr-1" /> Email Verification</span>
                            <span><FontAwesomeIcon icon={faShieldHalved} className="mr-1" /> Secure Reset</span>
                            <span><FontAwesomeIcon icon={faLock} className="mr-1" /> Encrypted</span>
                        </div>
                    </div>
                </div>

                {/* Right Side (Form) */}
                <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-white">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-black text-[#059669] mb-4">FreshCart</h1>
                        <h2 className="text-2xl font-bold mb-1">Check Your Email</h2>
                        <p className="text-gray-400 text-sm">Enter the 6-digit code sent to <span className="text-gray-600 font-semibold">{email}</span></p>
                    </div>

                    {/* Stepper - Step 1 is Success */}
                    <div className="flex items-center justify-center mb-10 relative w-full max-w-[240px] mx-auto">
                        <div className="absolute top-1/2 left-0 w-full h-px bg-gray-100" />
                        <div className="relative z-10 w-10 h-10 rounded-full bg-[#10b981] text-white flex items-center justify-center shadow-lg border-4 border-white">
                            <FontAwesomeIcon icon={faCheck} size="sm" />
                        </div>
                        <div className="flex-1" />
                        <div className="relative z-10 w-12 h-12 rounded-full bg-[#10b981] text-white flex items-center justify-center shadow-xl border-4 border-white">
                            <FontAwesomeIcon icon={faKey} />
                        </div>
                        <div className="flex-1" />
                        <div className="relative z-10 w-10 h-10 rounded-full bg-gray-100 text-gray-300 flex items-center justify-center border-2 border-white">
                            <FontAwesomeIcon icon={faLock} size="sm" />
                        </div>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 ml-1">Verification Code</label>
                            <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400">
                                    <FontAwesomeIcon icon={faShieldHalved} />
                                </span>
                                <input
                                    {...register("resetCode")}
                                    type="text"
                                    placeholder="•  •  •  •  •  •"
                                    className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:border-[#10b981] transition-all text-center tracking-[0.5em] text-gray-400 font-bold"
                                />
                            </div>
                        </div>

                        <div className="text-center">
                            <p className="text-xs text-gray-400">Didn't receive the code? <button type="button" className="text-[#10b981] font-bold hover:underline" onClick={() => {
                                forgetPasswordAction({ email })
                            }}>Resend Code</button></p>
                        </div>

                        <button
                            disabled={isSubmitting}
                            className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-green-100 active:scale-[0.98]"
                        >
                            {isSubmitting ? "Verifying..." : "Verify Code"}
                        </button>

                        <button type="button" onClick={() => router.back()} className="w-full text-xs font-bold text-gray-400 hover:text-gray-600 flex items-center justify-center gap-2">
                            <FontAwesomeIcon icon={faArrowLeft} /> Change email address
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}