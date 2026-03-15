import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck, faArrowRotateRight, faShieldHalved, faHeadset, faPhone, faEnvelope, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faTwitter, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";
import logo from "../../assets/images/mini-logo.png";
import Image from "next/image";
import { faCcVisa, faCcMastercard, faCcAmex } from "@fortawesome/free-brands-svg-icons";
export default function Footer() {
    return (
        <>

            <footer className="mt-50 h-vh ">
                <div className="top   px-5 py-4 bg-primary-500/8 flex justify-between items-center border-t border-primary-500/10">
                    <div className="container mx-auto grid grid-cols-1 gap-5  xl:grid-cols-4 md:grid-cols-2 space-y-5">



                        <ul className="flex items-center gap-5  ">
                            <li>
                                <p><FontAwesomeIcon icon={faTruck} className="text-primary-600 bg-primary-600/10 rounded-2xl p-4" /></p>

                            </li>
                            <li>
                                <p className="font-semibold">Free Shipping</p>
                                <p>On orders over 500 EGP</p>

                            </li>
                        </ul>

                        <ul className="flex items-center gap-5" >
                            <li>
                                <p><FontAwesomeIcon icon={faArrowRotateRight} className="text-primary-600 bg-primary-600/10 rounded-2xl p-4" /></p>

                            </li>
                            <li>
                                <p className="font-semibold">Easy Returns</p>
                                <p>14-day return policy</p>

                            </li>
                        </ul>
                        <ul className="flex items-center gap-5">
                            <li>
                                <p><FontAwesomeIcon icon={faShieldHalved} className="text-primary-600 bg-primary-600/10 rounded-2xl p-4" /></p>

                            </li>
                            <li>
                                <p className="font-semibold">Secure Payment</p>
                                <p>100% secure checkout</p>

                            </li>
                        </ul>
                        <ul className="flex items-center gap-5">
                            <li>
                                <p><FontAwesomeIcon icon={faHeadset} className="text-primary-600 bg-primary-600/10 rounded-2xl p-4" /></p>

                            </li>
                            <li>
                                <p className="font-semibold">24/7 Support</p>
                                <p>Contact us anytime</p>

                            </li>
                        </ul>
                    </div>

                </div>
                <div className="bottom bg-[#101828] text-white py-10 h-vh ">
                    <div className="container mx-auto grid grid-cols-1 gap-10  xl:grid-cols-6 md:grid-cols-2 space-y-5">
                        <div className="space-y-5 text-gray-400 lg:col-span-2 col-span-1">


                            <h2 className="flex items-center gap-2 text-gray-700 bg-white px-6 py-2 rounded-lg w-fit text-2xl font-bold">
                                <Image src={logo} alt="logo" width={30} height={30} />
                                <span className="">Fresh Cart</span> </h2>
                            <p>FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.</p>
                            <ul className="space-y-5">
                                <li className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faPhone} className="text-primary-600" />
                                    <span>+1 (800) 123-4567</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faEnvelope} className="text-primary-600" />
                                    <span>support@fresh-cart.com</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faLocationDot} className="text-primary-600" />
                                    <span>123 Street, New York, USA</span>
                                </li>
                            </ul>
                            <ul className="flex items-center gap-2  ">
                                <li>
                                    <FontAwesomeIcon icon={faFacebook} className="text-gray-400 bg-gray-400/10 rounded-full p-4 cursor-pointer hover:bg-primary-600 hover:text-white transition-all duration-300" />

                                </li>
                                <li>
                                    <FontAwesomeIcon icon={faTwitter} className="text-gray-400 bg-gray-400/10 rounded-full p-4 cursor-pointer hover:bg-primary-600 hover:text-white transition-all duration-300" />
                                </li>
                                <li>
                                    <FontAwesomeIcon icon={faInstagram} className="text-gray-400 bg-gray-400/10 rounded-full p-4 cursor-pointer hover:bg-primary-600 hover:text-white transition-all duration-300" />
                                </li>
                                <li>
                                    <FontAwesomeIcon icon={faYoutube} className="text-gray-400 bg-gray-400/10 rounded-full p-4 cursor-pointer hover:bg-primary-600 hover:text-white transition-all duration-300" />
                                </li>
                            </ul>
                        </div>
                        <div>
                            <ul className="space-y-5 text-gray-400">
                                <h3 className="font-bold text-lg text-white">Shop</h3>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">all products</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Categories</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">brands</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Electronics</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href=""> Men's Fashion</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Women's Fashion</Link></li>
                            </ul>


                        </div>
                        <div>
                            <ul className="space-y-5 text-gray-400">
                                <h3 className="font-bold text-lg text-white">Account</h3>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">My Account</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Order History</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Wishlist</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Shopping Cart</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Sign In</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Create Account</Link></li>
                            </ul>


                        </div>
                        <div>
                            <ul className="space-y-5 text-gray-400">
                                <h3 className="font-bold text-lg text-white">Support</h3>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Contact Us</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Help Center</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Shipping Info</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Returns & Refunds</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Track Order</Link></li>

                            </ul>
                        </div>

                        <div>
                            <ul className="space-y-5 text-gray-400">
                                <h3 className="font-bold text-lg text-white">Legal</h3>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Privacy Policy</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Terms of Service</Link></li>
                                <li className="cursor-pointer hover:text-primary-600 transition-all duration-300"><Link href="">Cookie Policy</Link></li>
                            </ul>
                        </div>

                    </div>
                    <div className="flex justify-between container mx-auto text-xs  bg-[#101828] text-white py-2 border-t border-gray-400/10">

                        <p>© 2026 FreshCart. All rights reserved.</p>
                        <ul className="flex items-center gap-5 con">
                            <li className="flex items-center gap-2"><FontAwesomeIcon icon={faCcVisa} />
                                <span>visa</span>

                            </li>
                            <li className="flex items-center gap-2"><FontAwesomeIcon icon={faCcMastercard} />
                                <span>mastercard</span>
                            </li>
                            <li className="flex items-center gap-2"><FontAwesomeIcon icon={faCcAmex} />
                                <span>amex</span>
                            </li>
                        </ul>
                    </div>

                </div>





            </footer>


        </>
    );
}