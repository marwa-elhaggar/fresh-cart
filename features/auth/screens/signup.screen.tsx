"use client";

import { faShieldHalved, faStar, faTruck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import reviewAuthor from "@/assets/images/review-author.png";
import { faGoogle, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "@/schemas/signup.schema";
import { SignupType } from "../types/signup.type";
import signupAction from "../server/signup.action";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation"



export default function SignupScreen() {

    const router = useRouter();




    const { register, handleSubmit, setError, formState: { errors } } = useForm<SignupType>({

        defaultValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
            agree: false,
            phoneNumber: ""
        },
        resolver: zodResolver(signupSchema),

        reValidateMode: "onBlur",

        mode: "onSubmit",
        
    });
    const onSubmit = async (data: SignupType) => {
        const response = await signupAction(data);
        if (response?.success) {
            console.log(response);
            toast.success(response.message);
            setTimeout(()=>{
                router.push("/login");

            } , 3000)
        }else{
            if(response?.errors){
                Object.keys(response.errors).forEach((key:string )=>{
                    setError(key as keyof SignupType,{ message:response.errors[key]})
                })

                console.log(response.message)

            }
        }

    }
    return (
        <>
            <div className="main grid grid-cols-1 lg:grid-cols-2">
                <div className="hero_section  p-15">
                    <div>
                        <h1 className="text-4xl font-bold mb-5">Welcome to <span className="text-primary-600">FreshCart</span></h1>
                        <p className="text-gray-700 mb-5 text-lg font-semibold">Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.</p>
                    </div>
                    <ul className="space-y-5">
                        <li className="flex items-center gap-2 ">
                            <FontAwesomeIcon icon={faStar} className="text-primary-600 bg-primary-100 p-3 rounded-full" />
                            <div className="flex flex-col gap-1 ">
                                <span className="text-lg font-semibold">Premium Quality</span>
                                <p className="text-gray-700">Premium quality products sourced from trusted suppliers.</p>
                            </div>
                        </li>
                        <li className="flex items-center gap-2      ">
                            <FontAwesomeIcon icon={faTruck} className="text-primary-600 bg-primary-100 p-3 rounded-full" />
                            <div className="flex flex-col gap-1 ">
                                <span className="text-lg font-semibold">Fast Delivery</span>
                                <p className="text-gray-700">Same-day delivery available in most areas</p>
                            </div>

                        </li>
                        <li className="flex items-center gap-2 ">
                            <FontAwesomeIcon icon={faShieldHalved} className="text-primary-600 bg-primary-100 p-3 rounded-full" />
                            <div className="flex flex-col gap-1 ">
                                <span className="text-lg font-semibold">Secure Shopping</span>
                                <p className="text-gray-700">Your data and payments are completely secure</p>
                            </div>
                        </li>
                    </ul>
                    <div className="usr_card bg-white p-8 rounded-2xl w-fit shadow-lg mt-10 ">
                        <div className="flex items-center gap-2">
                            <div className="img">
                                <img src={reviewAuthor.src} alt="" width={50} height={50} />
                            </div>
                            <div className="info flex flex-col ">
                                <span>- Sarah Johnson</span>
                                <div className="flex items-center gap-1">
                                    {Array.from({ length: 5 }).map((_, index) => (
                                        <FontAwesomeIcon key={index} icon={faStar} className="text-yellow-500" />
                                    ))}
                                </div>

                            </div>
                        </div>
                        <div className="text mt-5">
                            <i className="text-gray-500 text-lg">"FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!"</i>
                        </div>

                    </div>
                </div>
                <div className="form_section flex justify-center items-center ">
                    <div className="form_card bg-white p-8 rounded-2xl w-fit shadow-lg mt-10  flex flex-col gap-5 justify-center items-center">
                        <div className="header text-center">
                            <h1 className="text-4xl font-bold mb-5">Create  your account</h1>
                            <p className="text-gray-700 mb-5 text-lg ">Start your fresh journey with us today</p>
                        </div>
                        <div className="separator flex items-center gap-2">
                            <div className="line w-96 h-0.5 bg-gray-500 rounded-full"></div>
                            <span className="text-gray-500">or</span>
                            <div className="line w-full h-0.5 bg-gray-500 rounded-full"></div>
                        </div>

                       <form onSubmit={handleSubmit(onSubmit)}>

                            <div className="btn-group flex items-center gap-2">
                                <button className=" flex items-center gap-2 lg:px-20 px-10 py-2 border border-gray-300 rounded-lg hover:bg-gray-600/10 hover:text-gray-600 transition-colors duration-200">
                                    <FontAwesomeIcon icon={faGoogle} className="text-red-600" />
                                    <span className="font-semibold">Google</span>
                                </button>
                                <button className=" flex items-center gap-2 lg:px-20 px-10 py-2 border border-gray-300 rounded-lg hover:bg-gray-600/10 hover:text-gray-600 transition-colors duration-200">
                                    <FontAwesomeIcon icon={faFacebook} className="text-blue-600" />
                                    <span className="font-semibold">Facebook</span>
                                </button>
                            </div>
                            <div className="flex flex-col gap-2 mt-5 ">
                                <label htmlFor="name">Name</label>
                                <input type="text" className="form-control" placeholder="marwa" id="name" {...register("name")} />
                                {errors.name && <p className="text-red-600">{errors.name.message}</p>}
                                <label htmlFor="email">Email</label>
                                <input type="email" className="form-control" placeholder="marwa@example.com" id="email" {...register("email")} />
                                {errors.email && <p className="text-red-600">{errors.email.message}</p>}
                                <label htmlFor="password">Password</label>
                                <input type="password" className="form-control" placeholder="craete strong password" id="password" {...register("password")} />
                                {errors.password && <p className="text-red-600">{errors.password.message}</p>}
                                <div className="measure-complexity flex items-center gap-2 mt-2">

                                    <div className={`seperator w-full h-1 bg-gray-300 rounded-full ${errors.password ? "bg-red-600" : "bg-green-600 "}`}  ></div>
                                    <span className="text-gray-500"> {errors.password ? "weak" : " strong"}</span>
                                </div>
                                <p className="text-gray-500 text-sm">Must be at least 8 characters with numbers and symbols</p>
                                <label htmlFor="">Confirm Password</label>
                                <input type="password" className="form-control" placeholder="Confirm your password" {...register("confirmPassword")} />
                                {errors.confirmPassword && <p className="text-red-600">{errors.confirmPassword.message}</p>}
                                <label htmlFor="">Phone Number</label>
                                <input type="tel" className="form-control" placeholder="+01234567899" {...register("phoneNumber")} />
                                {errors.phoneNumber && <p className="text-red-600">{errors.phoneNumber.message}</p>}
                                <div className="flex items-center gap-2">
                                    <input type="checkbox" id="agree" className="w-5 h-5 cursor-pointer checked:bg-primary-600" {...register("agree")} />
                                    <label htmlFor="agree">I agree to the <span className="text-primary-600">terms and conditions</span></label>
                                </div>
                                {errors.agree && <p className="text-red-600">{errors.agree.message}</p>}
                                <button type="submit" className="bg-primary-600 text-white w-full mt-5 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-200 " >
                                    <div className="flex items-center gap-2 justify-center ">
                                        <FontAwesomeIcon icon={faUserPlus} className="text-white" />

                                        <span>Create My Account</span>
                                    </div>
                                </button>
                                <p className="text-center mt-2">Already have an account? <span className="text-primary-600">signin</span></p>
                            </div>


                        </form>

                    </div>

                </div>
            </div>
        </>
    );
}