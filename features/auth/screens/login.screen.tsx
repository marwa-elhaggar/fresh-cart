"use client"

import { faClock, faShieldHalved, faStar, faTruck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import reviewAuthor from "@/assets/images/review-author.png";
import { faGoogle, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faUserPlus, faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
import loginImage from "@/assets/images/vegitables.png";
import { SubmitHandler, useForm } from "react-hook-form";
import { LoginType } from "@/schemas/login.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/schemas/login.schema";
import loginAction from "../server/login.action";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { setToken } from "../server/auth.action";
import { setUser } from "../store/auth.slice";
import { useDispatch } from "react-redux";
import Link from "next/link";



export default function LoginScreen() {
    const dispatch = useDispatch(); 
    const router = useRouter();

   const {register,handleSubmit,formState:{errors},setError  } = useForm<LoginType>({
    defaultValues:{

        email:"",
        password:"",
        rememberMe: false
    },

    resolver : zodResolver(loginSchema),
    mode:"onChange",
    reValidateMode:"onChange",

   })

   const onSubmit:SubmitHandler<LoginType> =async (values)=>{
    try {
        const res = await loginAction(values);
        if(res?.success){
            await setToken(res?.data?.token || "",values?.rememberMe);
            dispatch(setUser({isAuthenticated:true,user:res?.data?.user}));

            toast.success(res?.message);
            setTimeout(() => {
                router.push("/");
            }, 1000);
        }else{
           Object.keys(res?.errors ||{}).forEach((key)=>{
            setError(key as keyof LoginType,{
                message: res?.errors?.email || res?.errors?.password,
            })
           })
        }
    } catch (error) {
        console.log(error);
    }
   }
    return (
        <>
            <div className="main grid grid-cols-1 lg:grid-cols-2">
                <div className="hero_section  p-15 flex flex-col gap-5 justify-center   items-center ">

                    <div className="image">
                        <img src={loginImage.src} alt="" className=" object-cover rounded-2xl shadow-xl" width={500} height={500} />
                    </div>
                    <h2 className="text-3xl font-bold mb-5 text-center">
                        FreshCart - Your One-Stop Shop for Fresh Products
                    </h2>
                    <p className="text-center text-lg font-semibold">Join thousands of happy customers who trust FreshCart for their daily grocery needs</p>
                    <ul className="flex items-center gap-2 mt-5 text-sm">
                        <li className="flex items-center gap-2">
                            <FontAwesomeIcon icon={faTruck} className="text-primary-600 p-3 rounded-full" />Free Delivery</li>
                        <li className="flex items-center gap-2">
                            <FontAwesomeIcon icon={faShieldHalved} className="text-primary-600 p-3 rounded-full" />Secure payments</li>
                        <li className="flex items-center gap-2">
                            <FontAwesomeIcon icon={faClock} className="text-primary-600 p-3 rounded-full" />24/7 Support</li>
                    </ul>
                </div>
                <div className="form_section flex justify-center p-5">
                    <div className="form_card bg-white p-8 rounded-2xl w-fit shadow-lg mt-10  flex flex-col gap-5 justify-center items-center">
                        <div className="header text-center">
                            <h1 className="text-4xl font-bold mb-5"> Fresh <span className="text-primary-600">Cart</span></h1>
                            <p className="text-gray-700 mb-5 text-xl font-bold">welcome back</p>
                            <p className="text-gray-700 mb-5 text-lg ">Sign in to continue your fresh shopping experience</p>

                        </div>

                        <form action="" onSubmit={handleSubmit(onSubmit)}>
                            <div className="btn-group flex flex-col items-center gap-2">
                                <button className=" flex items-center justify-center gap-2 lg:px-40 px-10 py-2 border border-gray-300 rounded-lg hover:bg-gray-600/10 hover:text-gray-600 transition-colors duration-200 w-full">
                                    <FontAwesomeIcon icon={faGoogle} className="text-red-600" />
                                    <span className="font-semibold whitespace-nowrap">Continue with Google</span>
                                </button>
                                <button className=" flex items-center justify-center gap-2 lg:px-40 px-10 py-2 border border-gray-300 rounded-lg hover:bg-gray-600/10 hover:text-gray-600 transition-colors duration-200 w-full">
                                    <FontAwesomeIcon icon={faFacebook} className="text-blue-600" />
                                    <span className="font-semibold whitespace-nowrap">Continue with Facebook</span>
                                </button>
                            </div>

                            <div className="separator flex items-center gap-2 mt-5 ">
                                <div className="line w-full h-0.5 bg-gray-500/50 rounded-full"></div>
                                <span className="text-gray-500 whitespace-nowrap">or continue with email</span>
                                <div className="line w-full h-0.5 bg-gray-500/50 rounded-full"></div>
                            </div>
                            <div className="flex flex-col gap-2 mt-5 ">


                                <div className="relative w-full">
                                    <label htmlFor="">Email</label>
                                    <input type="email" className="form-control w-full ps-10" placeholder="enter your email"  {...register("email")}/>
                                    <FontAwesomeIcon icon={faEnvelope} className="absolute left-2 top-2/3 transform -translate-y-1/2 text-gray-500" />
                                    
                                </div>
                                {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                                <div className="relative w-full">
                                    <div className="flex items-center justify-between">
                                        <label htmlFor="">Password</label>
                                        <Link href="/forget-password" className=" text-sm cursor-pointer hover:text-primary-600">forget password?</Link>
                                    </div>
                                    <input type="password" className="form-control w-full ps-10 focus-within:border-primary-600" placeholder="enter your password" {...register("password")}/>
                                    <FontAwesomeIcon icon={faLock} className="absolute left-2 top-2/3 transform -translate-y-1/2 text-gray-500" />
                                    
                                </div>
                                {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                                <div className="measure-complexity flex items-center gap-2 mt-2">


                                </div>


                                <div className="flex items-center gap-2">
                                    <input type="checkbox" id="agree" className="w-5 h-5 cursor-pointer accent-primary-600" {...register("rememberMe")}/>
                                    <label htmlFor="agree">keep me logged in</label>

                                </div>

                                <button type="submit" className="bg-primary-600 text-white w-full mt-5 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-200 ">
                                    <div className="flex items-center gap-2 justify-center ">


                                        <span>sign in</span>
                                    </div>
                                </button>
                                <p className="text-center mt-2">new to fresh cart? <Link href="/signup" className="text-primary-600">create an account</Link></p>
                            </div>


                        </form>

                    </div>

                </div>
            </div>
        </>
    );
}