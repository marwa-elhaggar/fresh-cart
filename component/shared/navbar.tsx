"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope, faUser, faMagnifyingGlass, faSearch, faCartShopping, faUserPlus, faAddressCard, faArrowRightFromBracket, faBars, faAngleDown, faGift, faBusSide, faQuestion, faHeadset, faClose, faTruck, faCircleUser } from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import logo from "../../assets/images/mini-logo.png";
import Link from "next/link";
import Image from "next/image";

import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { AppState } from "@/store/store";
import useLogOut from "@/features/auth/hooks/useLogOut";



export default function Navbar() {
    const categories = [
  { name: "All Categories", href: "/allCategories" },
  { name: "Electronics", href: "/products?category=electronics" },
  { name: "Women's Fashion", href: "/products?category=women" },
  { name: "Men's Fashion", href: "/products?category=men" },
  { name: "Beauty & Health", href: "/products?category=beauty" },
];
    const numOfCartItems = useSelector((appState: AppState) => appState.cart.numOfCartItems);
    const numOfWishlistItems = useSelector((appState: AppState) => appState.wishlist.count);
    
    
   
    const user  = useSelector((appState: AppState) => appState.auth.user);

    const { logOut } = useLogOut();
    const { isAuthenticated } = useSelector((appState: AppState) => appState.auth);


    const [open, setOpen] = useState(false);
    const currentRoute = usePathname();
    const [isFixed, setIsFixed] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

   useEffect(() => {
    const handleScroll = () => {
        // بنشيك لو نزلنا أكتر من 50 بكسل مثلاً عشان نفعل الـ Shadow
        if (window.scrollY > 50) {
            setIsFixed(window.scrollY > 40);
        } else {
            setIsFixed(false);
        }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
}, []);
    return (
        <>
            <nav className="px-2 py-2 shadow-sm " >

                {/* top nav */}



                <div className="border-b border-gray-300 hidden lg:block ">
                    <div className="flex justify-between items-center  py-2 container mx-auto  font-semibold text-gray-500 ">
                        <ul className=" flex gap-5  ">
                            <li>

                                <Link href="" className=" flex items-center gap-2 text-sm">
                                    <FontAwesomeIcon icon={faTruck} className=" text-primary-600 " />
                                    <span>Free Shipping on Orders 500 EGP</span>
                                </Link>


                            </li>
                            <li>

                                <Link href="" className="  flex items-center gap-2 text-sm">
                                    <FontAwesomeIcon icon={faGift} className=" text-primary-600 " />
                                    <span>New Arrivals Daily</span>
                                </Link>
                            </li>
                        </ul>

                        <div className="flex justify-between items-center  gap-5">

                            <ul className=" flex gap-5 relative px-5 after:content-[''] after:w-[.5px] after:h-4  after:bg-gray-300 after:absolute after:top-[50%] after:translate-y-[-50%] after:right-[-8px] ">
                                <li>

                                    <Link href="tel:+201000000000" className=" flex items-center gap-2 text-sm hover:text-primary-600 transition-colors duration-200 ">
                                        <FontAwesomeIcon icon={faPhone} />
                                        <span>+1 (800) 123-4567
                                        </span>
                                    </Link>


                                </li>
                                <li>

                                    <Link href="mailto:support@fresh-cart.com" className="  flex items-center gap-2 text-sm hover:text-primary-600 transition-colors duration-200 ">
                                        <FontAwesomeIcon icon={faEnvelope} />
                                        <span>support@fresh-cart.com</span>
                                    </Link>
                                </li>
                            </ul>


                            {isAuthenticated ? (
                                <ul className=" flex gap-5  ">
                                    <li>

                                        <Link href="/profile" className=" flex items-center gap-2 text-sm hover:text-primary-600 transition-colors duration-200 ">
                                            <FontAwesomeIcon icon={faUser} />
                                            <span>{user?.name}</span>
                                        </Link>


                                    </li>
                                    <li>

                                        <Link href="/signup" className="  flex items-center gap-2 text-sm text-primary-600 transition-colors duration-200 hover:text-red-600" onClick={logOut}>
                                            <FontAwesomeIcon icon={faArrowRightFromBracket} />
                                            <span >logout</span>
                                        </Link>
                                    </li>
                                </ul>

                            ) : (
                                <ul className=" flex gap-5  ">
                                    <li>

                                        <Link href="/login" className=" flex items-center gap-2 text-sm hover:text-primary-600 transition-colors duration-200 ">
                                            <FontAwesomeIcon icon={faUser} />
                                            <span>login</span>
                                        </Link>


                                    </li>
                                    <li>

                                        <Link href="/signup" className="  flex items-center gap-2 text-sm hover:text-primary-600 transition-colors duration-200 ">
                                            <FontAwesomeIcon icon={faUserPlus} />
                                            <span>signup</span>
                                        </Link>
                                    </li>
                                </ul>
                            )}
                        </div>



                    </div>
                </div>
                {/* main nav */}
                <div className={`transition-all duration-300 w-full   bg-white shadow-md ${isFixed ? 'fixed top-0 z-50 overflow-hidden' : 'sticky top-0 z-50'}`}>
                    <div ref={ref} className={`main-nav flex justify-between container items-center py-2 mx-auto gap-4`}    >
                        <div className="flex items-center gap-4 ">
                            <h1>
                                <Link href="/" className=" flex items-center gap-2 text-gray-700 hover:text-primary-600 transition-colors duration-200 ">

                                    <Image src={logo} alt="logo" width={30} height={30} />
                                    <h2 className="  font-bold text-2xl text-nowrap ">Fresh Cart</h2>

                                </Link>

                            </h1>
                            <div className=" search md:flex items-center gap-2 relative  hidden  ">

                                <input type="text" placeholder="Search for products" className=" form-control min-w-70 rounded-full bg-gray-100  focus:outline-none focus:border-primary-600 " />
                                <button className=" px-2   absolute right-0 top-0 h-full bg-primary-600 text-white rounded-full  w-12  ">
                                    <FontAwesomeIcon icon={faSearch} />
                                </button>




                            </div>
                        </div>



                        <ul className=" items-center gap-2  text-sm py-2  space-x-4 text-gray-700  after:content-[''] after:w-[.5px] after:h-10 after:bg-gray-400/40 after:ml-2 hidden lg:flex ">


                            <li>
                                <Link href="/" className={`flex flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentRoute === "/profile" ? "text-primary-600" : "text-gray-700"}`}>

                                    <span className=" font-semibold">HOME</span>
                                </Link>

                            </li>
                            <li>
                                <Link href="/shop" className={`flex flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentRoute === "/shop" ? "text-primary-600" : "text-gray-700"}`}>

                                    <span className=" font-semibold">SHOP</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="/categories" className={`flex flex-col items-center gap-2 group hover:text-primary-600 transition-colors duration-200 ${currentRoute === "/categories" ? "text-primary-600" : "text-gray-700"}`}>

                                    <span className=" font-semibold">CATEGORIES</span>
                                    <ul className="absolute hidden group-hover:block bg-white shadow-md top-10 w-40">
                                        {categories.map((category) => (
                                            <li key={category.name}>
                                                <Link href={category.href} className="block px-4 py-2 hover:bg-gray-100 transition-colors duration-200">
                                                    {category.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </Link>
                            </li>
                            <li>
                                <Link href="/brands" className={`flex flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentRoute === "/brands" ? "text-primary-600" : "text-gray-700"}`}>

                                    <span className=" font-semibold">BRANDS</span>
                                </Link>
                            </li>


                        </ul>


                        <div className="md:flex items-center gap-2 hidden ">
                            <Link href="/support" className={`flex  items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentRoute === "/support" ? "text-primary-600" : "text-gray-700"}`}>


                                <FontAwesomeIcon icon={faHeadset} size="lg" className=" text-primary-600 bg-primary-600/10 rounded-full p-2 hover:bg-primary-600/20  transition-colors duration-200" />
                                <div className=" flex flex-col items-center gap-1 ">
                                    <span className=" font-semibold text-xs text-gray-400">SUPPORT</span>
                                    <p className="  text-gray-600 font-semibold">24/7 help</p>
                                </div>
                            </Link>
                        </div>

                        <ul className=" flex items-center gap-2  text-sm py-2  space-x-4 text-gray-700 ">

                            <li className="relative">
                                <Link href="/wishlist" className={`flex flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentRoute === "/wishlist" ? "text-primary-600" : "text-gray-700"}`}>
                                    <FontAwesomeIcon icon={faHeart} size="xl" />

                                </Link>
                                {numOfWishlistItems > 0 && <span className=" badge badge-primary bg-red-500 absolute top-[-10px] right-[-10px] z-10 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">{numOfWishlistItems}</span>}
                            </li>

                            <li className="relative">
                                <Link href="/cart" className={`flex flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentRoute === "/cart" ? "text-primary-600" : "text-gray-700"}`}>
                                    <FontAwesomeIcon icon={faCartShopping} size="xl" className=" " />

                                </Link>
                                {numOfCartItems > 0 && <span className=" badge badge-primary bg-primary-600 absolute top-[-10px] right-[-10px] z-10 text-white font-bold rounded-full w-4 h-4 flex items-center justify-center text-xs">{numOfCartItems}</span>}
                            </li>
                            <li>

                                {isAuthenticated ? (
                                    <Link href="/profile" className={`lg:flex hidden flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 text-primary-600 `}>

                                        <FontAwesomeIcon icon={faCircleUser} size="xl" />


                                    </Link>
                                ) : (
                                    <Link href="/login" className={`lg:flex hidden flex-col items-center gap-2 hover:text-primary-600 transition-colors duration-200 ${currentRoute === "/login" ? "text-primary-600" : "text-gray-700"}`}>
                                        <button className="btn bg-primary-600 text-white  flex items-center gap-2 rounded-full">
                                            <FontAwesomeIcon icon={faUser} />
                                            <span className=" text-sm">sign in</span>
                                        </button>
                                    </Link>
                                )}
                            </li>

                        </ul>

                        <button className="btn bg-primary-600 text-white  flex items-center gap-2 p-2 rounded-xl lg:hidden" onClick={() => setOpen(!open)}>
                            <FontAwesomeIcon icon={faBars} />

                        </button>


                    </div>
                </div>
                {/* bottom nav */}







            </nav>
            <div className={`background fixed top-0 left-0 right-0 z-50 bg-black/50 inset-0 ${open ? "block" : "hidden"} lg:hidden`}>
                <div className="offCanvas right-0 z-50 w-80 h-screen overflow-y-auto absolute bg-white flex flex-col gap-2 animate-slide-in">
                    <div className=" flex items-center gap-2 justify-between border-b border-gray-200 p-4 bg-gray-50 ">
                        <h1 className=" flex items-center gap-2 ">
                            <Image src={logo} alt="logo" width={30} height={30} />
                            <span className=" font-bold text-xl capitalize">fresh cart</span>
                        </h1>
                        <FontAwesomeIcon icon={faClose} size="sm" className=" cursor-pointer font-bold bg-gray-200 text-gray-700 rounded-full p-2 " onClick={() => setOpen(false)} />

                    </div>



                    <div className=" search  relative  p-4  border-b border-gray-200">

                        <input type="text" placeholder="Search for products" className=" form-control min-w-64 rounded-lg bg-gray-100  focus:outline-none focus:border-primary-600 " />
                        <button className="    absolute right-14 top-1/2 -translate-y-1/2  bg-primary-600 text-white rounded-lg w-8 h-8 flex items-center justify-center">
                            <FontAwesomeIcon icon={faMagnifyingGlass} />
                        </button>




                    </div>



                    <div className="p-4 flex flex-col  gap-2 ">


                        <ul className=" flex flex-col  gap-2  text-lg capitalize   font-semibold text-gray-500 border-b border-gray-200 py-2 ">
                            <li className=" hover:text-primary-600 transition-colors duration-200 hover:bg-primary-50 hover:border-primary-600 hover:border hover:rounded-xl p-3 border-none"><Link href="/">home</Link></li>
                            <li className=" hover:text-primary-600 transition-colors duration-200 hover:bg-primary-50 hover:border-primary-600 hover:border hover:rounded-xl p-3 border-none"><Link href="/shop">shop</Link></li>
                            <li className=" hover:text-primary-600 transition-colors duration-200 hover:bg-primary-50 hover:border-primary-600 hover:border hover:rounded-xl p-3 border-none"><Link href="/categories">categories</Link></li>
                            <li className=" hover:text-primary-600 transition-colors duration-200 hover:bg-primary-50 hover:border-primary-600 hover:border hover:rounded-xl p-3 border-none"><Link href="/brands">brands</Link></li>
                        </ul>
                        <ul className=" flex flex-col  gap-2 text-sm capitalize  py-2 space-x-4 text-gray-500 border-b border-gray-200  ">
                            <li className="flex gap-2 items-center ho   ver:text-primary-600 transition-colors duration-200 hover:bg-primary-50 hover:border-primary-600 hover:border hover:rounded-xl p-3 border-none">
                                <FontAwesomeIcon icon={faHeart} size="lg" className=" text-red-500 bg-red-50 rounded-full p-2" />
                                <Link href="/wishlist">wishlist</Link></li>
                            <li className="flex gap-2 items-center hover:text-primary-600 transition-colors duration-200 hover:bg-primary-50 hover:border-primary-600 hover:border hover:rounded-xl p-3 border-none">
                                <FontAwesomeIcon icon={faCartShopping} size="lg" className=" text-primary-600 bg-primary-50 rounded-full p-2" />
                                <Link href="/cart">cart</Link></li>
                        </ul>

                        {isAuthenticated ? (
                            <ul className=" flex flex-col  gap-2 text-lg capitalize  p-2  text-gray-500 border-b border-gray-200 justify-evenly ">
                                <li><Link href="/profile" className=" flex  items-center gap-2  text-primary-600  capitalize  ">
                                    <FontAwesomeIcon icon={faUser} />
                                    <span className="">profile</span>
                                </Link></li>
                                <li><Link href="/register" className=" text-primary-600  bg-white  flex items-center gap-2 rounded-lg text-lg py-2  hover:text-red-600" onClick={logOut}>
                                    <FontAwesomeIcon icon={faArrowRightFromBracket} />
                                    <span className="">logout</span>
                                </Link></li>
                            </ul>
                        ) : (
                            <ul className=" flex   gap-2 text-lg capitalize  p-4  text-gray-500 border-b border-gray-200 justify-evenly ">
                                <li><Link href="/login"><button className="btn bg-primary-600 text-white border-2 border-primary-600  flex items-center gap-2 rounded-lg text-lg py-2  px-7 hover:bg-primary-700 capitalize">

                                    <span className="">sign in</span>
                                </button></Link></li>
                                <li><Link href="/register"><button className="btn border-2 border-primary-600 text-primary-600 bg-white  flex items-center gap-2 rounded-lg text-lg py-2 px-7 hover:bg-primary-50 capitalize">

                                    <span className="">sign up</span>
                                </button></Link></li>
                            </ul>
                        )}

                        <div className=" flex items-center gap-2 p-4 bg-gray-50 rounded-xl">
                            <FontAwesomeIcon icon={faHeadset} size="xl" className=" text-primary-600 bg-primary-600/10 rounded-full p-2 hover:bg-primary-600/20  transition-colors duration-200" />
                            <div className=" flex flex-col  capitalize">
                                <span className=" font-semibold  ">need help?</span>
                                <Link href="/support" className=" font-semibold text-sm text-primary-600"   >contact support</Link>
                            </div>


                        </div>
                    </div>

                </div>
            </div>




        </>
    );
}