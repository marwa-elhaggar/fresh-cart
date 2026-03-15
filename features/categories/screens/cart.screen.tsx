"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan, faMinus, faPlus, faArrowRight, faShoppingCart, faBagShopping, faTruck, faTag, faLock, faArrowLeft } from "@fortawesome/free-solid-svg-icons";
// import { faShieldCheck } from "@fortawesome/free-regular-svg-icons";
import { faCreditCard } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import { AppState } from "@/store/store";
import freshCart from "@/assets/images/freshcart-logo.svg";
import { CartItem } from "@/features/cart/types/cart.type";
import { useDispatch } from "react-redux";
import { setCart, updateLocalCount, clearCartLocal } from "@/features/cart/store/cart.slice";
import { updateProductCount, removeProductFromCart, clearCart } from "@/features/cart/actions/cart.action";
export default function CartScreen() {


    const dispatch = useDispatch();
    const numOfCartItems = useSelector((appState: AppState) => appState.cart.numOfCartItems);
    const cartId = useSelector((appState: AppState) => appState.cart.cartId);
    const products = useSelector((appState: AppState) => appState.cart.products);
    const totalCartPrice = useSelector((appState: AppState) => appState.cart.totalCartPrice);
    const cart = useSelector((appState: AppState) => appState.cart);
    const loading = useSelector((appState: AppState) => appState.cart.isLoading);


    const handleClearCart = async () => {
        dispatch(clearCartLocal());
        try {
            
            const response = await clearCart();

            if (response.status === "success") {
                
                dispatch(setCart(response));
            }
        } catch (error) {
            console.error("فشل حذف المنتج", error);
        }
    };
    const handleRemoveItem = async (productId: string) => {
        try {
            
            const response = await removeProductFromCart(productId);

            if (response.status === "success") {
                
                dispatch(setCart(response));
            }
        } catch (error) {
            console.error("failed to remove item", error);
        }
    };

    const handleUpdateCount = async (productId: string, newCount: number) => {
        
        if (newCount < 1) return;

        
        dispatch(updateLocalCount({ id: productId, count: newCount }));

        try {
            
            const response = await updateProductCount(productId, newCount);

            if (response.status === "success") {
                
                dispatch(setCart(response));
                dispatch(setCart(response));
            }
        } catch (error) {
            console.error("failed to update count", error);
            
        }
    };;



    return (
        <div className="bg-gray-50 min-h-screen py-12 ">
            <div className="container mx-auto px-4">
                <div className="flex flex-col justify-between gap-2 mb-8">
                    <div className="flex  items-center gap-2">

                        <FontAwesomeIcon icon={faShoppingCart} className="text-3xl text-white p-2 bg-linear-to-r from-[#20a354] to-[#1a8c47] rounded-xl" />
                        <h1 className="text-3xl font-bold  ">
                            shopping cart
                        </h1>
                    </div>

                    <p className="text-gray-500 ">you have <span className="text-[#20a354] font-bold">{numOfCartItems} items</span>  in your cart</p>

                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    <div className="lg:col-span-8 space-y-4">
                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
                                <div className="w-12 h-12 border-4 border-[#20a354] border-t-transparent rounded-full animate-spin mb-4"></div>
                                <p className="text-gray-500 font-bold">Fetching your cart items...</p>
                            </div>
                        ) : products.length > 0 ? (
                            products.map((item) => (
                                <div key={item._id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                                    
                                    <div className="w-24 h-24 bg-gray-50 rounded-xl overflow-hidden  relative">
                                        <Image
                                            src={item.product.imageCover}
                                            alt={item.product.title}
                                            fill
                                            className="object-contain p-2"
                                        />


                                    </div>

                                    
                                    <div className="flex-1 flex flex-col gap-2">
                                        <h3 className="font-bold text-[#003d29] line-clamp-1">{item.product.title}</h3>
                                        {/* {item.product.quantity > 0 ? (
                                            <span className="  bg-primary-600/90 text-white rounded-lg  text-xs w-fit p-1 shadow-sm cursor-pointer hover:bg-gray-100 transition-colors">
                                                In Stock
                                            </span>
                                        ) : (
                                            <span className=" bg-red-500/90 text-white rounded-lg  text-xs w-fit p-1 shadow-sm cursor-pointer hover:bg-gray-100 transition-colors">
                                                Out of Stock
                                            </span>
                                        )} */}

                                        <p className=" text-xs bg-primary-100 w-fit px-3 py-1 rounded-lg text-primary-800">{item.product.category.name}</p>

                                        <p className=" flex items-center gap-1 text-xs mt-1"><span className="font-bold text-[#20a354]  text-sm">{item.price} EGP </span> per unit</p>


                                        <div className="flex items-center gap-3 bg-gray-50 px-3 py-2 rounded-full border border-gray-100 w-fit mt-2">
                                            <button className="w-7 h-7 rounded-xl bg-gray-100/90 flex items-center justify-center text-gray-500 hover:bg-gray-50/90 shadow-sm transition-all" disabled={item.count > 1 ? false : true} onClick={() => handleUpdateCount(item.product._id, item.count - 1)}>
                                                <FontAwesomeIcon icon={faMinus} size="xs" />
                                            </button>
                                            <span className="font-bold text-sm min-w-[20px] text-center">{item.count}</span>
                                            <button className="w-7 h-7 rounded-xl bg-primary-600/90 flex items-center justify-center text-white hover:bg-primary-700/90 shadow-sm transition-all" onClick={() => handleUpdateCount(item.product._id, item.count + 1)}>
                                                <FontAwesomeIcon icon={faPlus} size="xs" />
                                            </button>
                                        </div>
                                    </div>

                                    
                                    <button className="text-red-500 text-xs mt-2 flex items-center gap-1 " onClick={() => handleRemoveItem(item.product._id)}>
                                        <p className=" font-bold text-black   text-center flex-col  "><span>total :</span> <span className="text-[#20a354]">{item.price * item.count} EGP</span></p>

                                        <FontAwesomeIcon icon={faTrashCan} className=" bg-red-100/90 text-red-500 rounded-lg  text-xs w-fit p-3 shadow-sm cursor-pointer hover:bg-red-500 hover:text-white transition-colors" />
                                    </button>

                                </div>
                            ))
                        ) : (
                            <div className="bg-white p-10 rounded-2xl text-center border border-dashed border-gray-300 text-gray-400">
                                Your cart is empty. <Link href="/" className="text-[#20a354] underline">Start shopping</Link>
                            </div>
                        )}

                        
                        {products.length > 0 && (
                            <div className="flex justify-between gap-2 w-full">
                                <button className="text-xs mt-2 flex items-center gap-1 ">continue shopping</button>
                                <button className="text-gray-500 text-xs mt-2 flex items-center gap-1 " onClick={handleClearCart}>

                                    <p className=" font-bold   text-center flex-col  ">Clear all items</p>

                                    <FontAwesomeIcon icon={faTrashCan} className=" " />
                                </button>
                            </div>
                        )}
                    </div>

                    
                    <div className="lg:col-span-4 w-full rounded-2xl h-fit bg-white  shadow-lg overflow-hidden border border-gray-100 font-sans md:sticky md:top-20">

                        
                        <div className="bg-[#1a8c47] p-5 text-white ">
                            <div className="flex items-center gap-3 mb-1">
                                <FontAwesomeIcon icon={faBagShopping} className="text-xl" />
                                <h2 className="text-xl font-bold">Order Summary</h2>
                            </div>
                            <p className="text-sm opacity-90 ml-8">4 items in your cart</p>
                        </div>

                        <div className="p-6">
                            
                            <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 mb-6">
                                <div className="bg-[#20a354] w-10 h-10 rounded-full flex items-center justify-center ">
                                    <FontAwesomeIcon icon={faTruck} className="text-white text-sm" />
                                </div>
                                <div>
                                    <h4 className="text-[#1a8c47] font-bold text-sm">Free Shipping!</h4>
                                    <p className="text-[#20a354] text-xs">You qualify for free delivery</p>
                                </div>
                            </div>

                            
                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between items-center text-gray-600">
                                    <span className="text-base">Subtotal</span>
                                    <span className="font-bold text-gray-800">{totalCartPrice} EGP</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-600">Shipping</span>
                                    <span className="text-[#20a354] font-bold">FREE</span>
                                </div>
                            </div>

                            <div className="h-px bg-gray-100 border-t border-dashed border-gray-300 mb-6"></div>

                            {/* Total */}
                            <div className="flex justify-between items-end mb-8">
                                <span className="text-xl font-bold text-gray-900">Total</span>
                                <div className="text-right">
                                    <span className="text-3xl font-black text-gray-900">{totalCartPrice}</span>
                                    <span className="text-sm font-bold text-gray-500 ml-1">EGP</span>
                                </div>
                            </div>

                            {/* Promo Code Input Button */}
                            <button className="w-full border-2 border-dashed border-gray-200 rounded-2xl py-4 flex items-center justify-center gap-3 text-gray-500 font-medium mb-4 hover:bg-gray-50 transition-colors">
                                <FontAwesomeIcon icon={faTag} className="rotate-90" />
                                Apply Promo Code
                            </button>

                            {/* Checkout Button */}
                            <button className="w-full bg-[#1a8c47] text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-md hover:bg-[#146e38] transition-all active:scale-[0.98] mb-6">
                                <FontAwesomeIcon icon={faLock} size="sm" />
                                <Link href="/checkout">
                                    Secure Checkout
                                </Link>
                            </button>

                            {/* Trust Badges */}
                            <div className="flex justify-center items-center gap-6 mb-8 text-xs font-semibold text-gray-500">
                                <div className="flex items-center gap-2">
                                    {/* <FontAwesomeIcon icon={faShieldCheck} className="text-[#20a354] text-sm" /> */}
                                    <Link href="/checkout">
                                        Secure Checkout
                                    </Link>
                                </div>
                                <div className="h-4 w-px bg-gray-200"></div>
                                <div className="flex items-center gap-2">
                                    <FontAwesomeIcon icon={faTruck} className="text-[#3b82f6] text-sm" />
                                    Fast Delivery
                                </div>
                            </div>

                            {/* Back Link */}
                            <button className="w-full text-[#1a8c47] font-bold flex items-center justify-center gap-2 hover:underline">
                                <FontAwesomeIcon icon={faArrowLeft} size="sm" />
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}