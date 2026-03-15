"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan, faHeart, faShoppingCart, faArrowLeft, faCheck } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";
import { getLoggedUserWishlist, removeFromWishlist } from "../actions/wishlist.action";
import { useDispatch, useSelector } from "react-redux";
import { AppState } from "@/store/store";
import { toast } from "react-toastify";
import { WishlistResponse } from "../types/whishlist.type";
import { setWishlist } from "../store/wishlist.slice";
import { addToCart, getLoggedUserCart } from "@/features/cart/actions/cart.action";
import { CartResponse, Product } from "@/features/cart/types/cart.type";
import { setCart } from "@/features/cart/store/cart.slice";
// بيانات وهمية


export default function WishlistScreen() {

    const cart = useSelector((appState: AppState) => appState.cart);
    const wishlist = useSelector((appState: AppState) => appState.wishlist);
    const dispatch = useDispatch();
    const handleRemoveFromWishlist = async (productId: string) => {
        try {
            const response = await removeFromWishlist(productId);
            console.log(response);
            if (response.status === "success") {
                toast.success(response.message);
                const wishlistInfo: WishlistResponse = await getLoggedUserWishlist();



                dispatch(setWishlist(wishlistInfo));





            }
        } catch (error) {
            console.log(error);
        }

    }

    const handleAddToCart = async (productId: string) => {
        try {
            const response = await addToCart(productId);
            console.log(response);
            if (response.status === "success") {
                toast.success(response.message);
                const cartInfo: CartResponse = await getLoggedUserCart();



                dispatch(setCart(cartInfo));





            }
        } catch (error) {
            console.log(error);
        }

    }





    return (
        <div className="bg-gray-50 min-h-screen py-8">
            <div className="container mx-auto px-4">

                {/* Header - My Wishlist */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100">
                        <FontAwesomeIcon icon={faHeart} className="text-red-500" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-[#003d29]">My Wishlist</h1>
                        <p className="text-gray-400 text-xs">{wishlist.wishlistItems.length} items saved</p>
                    </div>
                </div>

                {/* 1. Desktop View (Table) - Hidden on Mobile */}
                <div className="hidden md:block bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50/50 border-b border-gray-50">
                            <tr>
                                <th className="p-6 text-gray-400 font-medium text-sm">Product</th>
                                <th className="p-6 text-gray-400 font-medium text-sm">Price</th>
                                <th className="p-6 text-gray-400 font-medium text-sm">Status</th>
                                <th className="p-6 text-gray-400 font-medium text-sm text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {wishlist.wishlistItems.map((item) => (
                                <tr key={item._id} className="border-b last:border-0 border-gray-50">
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-20 h-20 bg-gray-50 rounded-2xl overflow-hidden relative border border-gray-100">
                                                <Image src={item.imageCover} alt={item.title} fill className="object-contain p-2" />
                                            </div>
                                            <div className="max-w-[300px]">
                                                <h3 className="font-bold text-[#003d29] text-sm">{item.title}</h3>
                                                <p className="text-xs text-gray-400">{item.category?.name}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <p className="font-bold text-[#003d29]">{item.price} EGP</p>
                                    </td>
                                    <td className="p-6">
                                        {item.quantity > 0 ? (
                                            <span className="text-[10px] bg-primary-100 text-primary-400 font-bold px-3 py-1 rounded-full flex items-center gap-1.5 w-fit">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary-400"></div> In Stock
                                            </span>
                                        ) : (
                                            <span className="text-[10px] bg-gray-50 text-gray-500 font-bold px-2 py-1 rounded-full flex items-center gap-1.5 w-fit border border-gray-100">
                                                <FontAwesomeIcon icon={faShoppingCart} size="xs" /> In Cart
                                            </span>
                                        )}
                                    </td>
                                    <td className="p-6">
                                        <div className="flex justify-end gap-3">
                                           {(cart.products.find((product: any) => product.product._id === item._id)) ? (
                                            <Link href="/cart" className=" bg-primary-100 text-primary-400 py-2 px-4 w-fit rounded-lg font-bold text-sm flex items-center justify-center gap-2">
                                                <FontAwesomeIcon icon={faCheck} className="text-primary" /> View Cart
                                            </Link>
                                           ) : (
                                            <button className="bg-primary-400 text-white px-4 py-2 rounded-lg font-bold text-xs" onClick={() => handleAddToCart(item._id)}> <FontAwesomeIcon icon={faShoppingCart} /> Add to Cart</button>
                                           )}
                                            <button className="p-3 text-gray-300 hover:text-red-500" onClick={() => handleRemoveFromWishlist(item._id)}><FontAwesomeIcon icon={faTrashCan} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* 2. Mobile View (Cards) - Shown only on Mobile */}
                <div className="md:hidden space-y-0 bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
                    {wishlist.wishlistItems.map((item, index) => (
                        <div key={item._id} className={`p-6 ${index !== wishlist.wishlistItems.length - 1 ? 'border-b border-gray-100' : ''}`}>
                            <div className="flex gap-4 mb-4">
                                <div className="w-20 h-20 bg-gray-50 rounded-2xl overflow-hidden relative border border-gray-100  ">
                                    <Image src={item.imageCover} alt={item.title} fill className="object-contain p-2" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#003d29] text-base leading-snug mb-1">{item.title}</h3>
                                    <p className="text-xs text-gray-400">{item.category?.name}</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-gray-400 text-sm font-medium">Price:</span>
                                    <span className="font-black text-[#003d29]">{item.price} EGP</span>
                                    {item.price && <span className="text-gray-300 text-xs line-through">{item.price} EGP</span>}
                                </div>

                                <div className="flex items-center gap-2">
                                    <span className="text-gray-400 text-sm font-medium">Status:</span>
                                    {item.quantity > 0 ? (
                                        <span className="text-[10px] bg-primary-100 text-primary-400 font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary-400"></div> In Stock
                                        </span>
                                    ) : (
                                        <span className="text-[10px] bg-primary-100 text-primary-400 font-bold px-3 py-1 rounded-full flex items-center gap-1.5">
                                            <FontAwesomeIcon icon={faShoppingCart} size="xs" /> In Cart
                                        </span>
                                    )}
                                </div>

                                <div className="flex gap-2 pt-2">
                                    {(item._id === cart.products.find((product: any) => product._id === item.id)?.product._id) ? (
                                        <Link href="/cart" className="flex-1 bg-primary-400 text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2">
                                            <FontAwesomeIcon icon={faCheck} className="text-green-500" /> View Cart
                                        </Link>
                                    ) : (
                                        <button className="flex-1 bg-gray-50 text-gray-600 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 border border-gray-100" onClick={() => handleAddToCart(item._id)}>
                                            <FontAwesomeIcon icon={faShoppingCart} className="text-green-500" /> Add to Cart
                                        </button>
                                    )}
                                    <button className="w-12 h-12 flex items-center justify-center border border-gray-100 rounded-xl text-gray-300 hover:text-red-500">
                                        <FontAwesomeIcon icon={faTrashCan} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Continue Shopping Link */}
                <div className="mt-8">
                    <Link href="/" className="text-gray-500 font-bold text-sm flex items-center gap-2 hover:text-[#20a354] transition-colors">
                        <FontAwesomeIcon icon={faArrowLeft} /> Continue Shopping
                    </Link>
                </div>

            </div>
        </div>
    );
}