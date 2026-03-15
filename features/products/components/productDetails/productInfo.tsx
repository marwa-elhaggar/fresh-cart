"use client"
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
    faStar,
    faStarHalfStroke,
    faPlus,
    faMinus,
    faCartShopping,
    faBolt,
    faShareNodes
} from '@fortawesome/free-solid-svg-icons';
import { faHeart, faStar as faStarRegular } from '@fortawesome/free-regular-svg-icons';
import { Product } from '../../types/products.type';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { useState } from 'react';
import { AppState } from "@/store/store";
import { addToCart, getLoggedUserCart, removeProductFromCart, updateProductCount } from "@/features/cart/actions/cart.action";
import { useDispatch } from "react-redux";
import { setCart, updateLocalCount } from "@/features/cart/store/cart.slice";
import { toast } from 'react-toastify';
import { cartActions } from '@/features/cart/store/cart.slice';
import { CartItem, CartResponse } from "@/features/cart/types/cart.type";
import { addToWishlist, getLoggedUserWishlist, removeFromWishlist } from "@/features/wishlist/actions/wishlist.action";
import { WishlistResponse } from "@/features/wishlist/types/whishlist.type";
import { setWishlist } from "@/features/wishlist/store/wishlist.slice";
export default function ProductInfo({ product }: { product: Product }) {
    const [count, setCount] = useState(0);
    const cart = useSelector((state: AppState) => state.cart);
    const cartItem = cart.products.find((item) => item.product._id === product._id) as CartItem;
    const isProductInCart = cart.products.some((item) => item.product._id === product._id);
    const dispatch = useDispatch();
    const handleRemoveItem = async (productId: string) => {
        try {
            const response = await removeProductFromCart(productId);

            if (response.status === "success") {
                dispatch(setCart(response));
            }
        } catch (error) {
            console.error("فشل حذف المنتج", error);
        }
    };
 

    const handleAddToCart = async () => {
        

        try {
            const response = await addToCart(product._id);
            console.log(response);
            if (response.status === "success") {
                toast.success(response.message);
                const cartInfo:CartResponse = await getLoggedUserCart();


                dispatch(setCart(cartInfo));





            }
        } catch (error) {
            console.log(error);
        }

    }

    const handleAddToWishlist = async () => {
        try {
            const response = await addToWishlist(product._id);
            console.log(response);
            if (response.status === "success") {
                toast.success(response.message);
                const wishlistInfo:WishlistResponse = await getLoggedUserWishlist();


                dispatch(setWishlist(wishlistInfo));





            }
        } catch (error) {
            console.log(error);
        }

    }


    const handleUpdateCount = async (productId: string, newCount: number) => {
        // 1. حماية: لو الكمية بقت 0 اطلعي وماتعمليش حاجة
        if (newCount < 1) return;

        // 2. تحديث سريع في الريدكس (عشان الرقم يتغير فوراً قدام اليوزر)
        dispatch(updateLocalCount({ id: productId, count: newCount }));

        try {
            // 3. نكلم الـ API بتاع Route Misr لتحديث الكمية
            // المار بيحتاج الـ id والـ count الجديد في الـ body
            const response = await updateProductCount(productId, newCount);

            if (response.status === "success") {
                // 4. السيرفر بيرجع الكارت كاملة بعد التعديل، فبنحدث الريدكس بيها للتأكيد
                const cartInfo:CartResponse = await getLoggedUserCart();
                dispatch(setCart(cartInfo));
            }
        } catch (error) {
            console.error("فشل تحديث الكمية", error);
            // هنا ممكن ترجعي الكمية القديمة لو حصل ايرور
        }
    };;

    const handelAddToWishlist = async () => {
        try {
            const response = await addToWishlist(product._id);
            console.log(response);
            if (response.status === "success") {
                toast.success(response.message);
                const wishlistInfo:WishlistResponse = await getLoggedUserWishlist();


                dispatch(setWishlist(wishlistInfo));




            }
        } catch (error) {
            console.log(error);
        }

    }

    


    const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);

    // هدمج الصورة الرئيسية مع مصفوفة الصور لو موجودة
    const allImages = [product.imageCover, ...(product.images || [])];
    return (
        <div className="container mx-auto p-6 bg-white rounded-3xl shadow-sm border border-gray-50">
            <div className="flex flex-col lg:flex-row gap-12">

                {/* <div className="w-full lg:w-1/2 flex gap-4 flex-col justify-between">
          
         
          
          <div className="flex-1 bg-[#f3f3f3] rounded-3xl overflow-hidden flex items-center justify-center p-8">
            <img src={product.imageCover} className="max-w-full h-auto object-contain" alt="main product" />
          </div>
         

           <div className="flex  gap-4">
            {[1, 2, 3].map((img) => (
              <div key={img} className={`w-20 h-24 rounded-xl border-2 overflow-hidden cursor-pointer ${img === 2 ? 'border-[#20a354]' : 'border-gray-100'}`}>
                <img src={product.imageCover} className="w-full h-full object-cover bg-[#f3f3f3]" alt="thumbnail" />
              </div>
            ))}
          </div>
        </div> */}


                <div className="w-full lg:w-[30%] h-3/4 flex flex-col gap-4 lg:sticky lg:top-0 shadow-sm rounded-3xl p-4">

                    {/* 1. السلايدر الرئيسي الكبير */}
                    <div className="w-full overflow-hidden rounded-3xl ">
                        <Swiper
                            spaceBetween={10}
                            // الربط هنا: بنقول للكبير "استخدم السلايدر اللي متخزن في thumbsSwiper"
                            thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                            modules={[FreeMode, Thumbs]}
                            className="mainProductSlider h-[400px] md:h-[500px]"
                        >
                            {allImages.map((img, index) => (
                                <SwiperSlide key={index} className="flex items-center justify-center p-8">
                                    <img
                                        src={img}
                                        alt={`product-${index}`}
                                        className="max-w-full h-full object-contain mix-blend-multiply"
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>

                    {/* 2. السلايدر الصغير (Thumbnails) */}
                    <div className="w-full">
                        <Swiper
                            // السطر ده هو الأهم: بيخزن السلايدر ده في الـ State أول ما يحمل
                            onSwiper={setThumbsSwiper}
                            spaceBetween={15}
                            centeredSlides={true}
                            slidesPerView={4}
                            freeMode={true}
                            watchSlidesProgress={true}
                            modules={[FreeMode, Thumbs]}
                            className="thumbnailSlider "
                        >
                            {allImages.map((img, index) => (
                                <SwiperSlide key={index} className="cursor-pointer">
                                    {({ isActive }) => (
                                        <div className={`w-20 h-24 rounded-xl border-2 overflow-hidden transition-all duration-300 ${isActive ? 'border-[#20a354] scale-95' : 'border-transparent'} hover:border-[#20a354]`}>
                                            <img
                                                src={img}
                                                className="w-full h-full object-cover "
                                                alt={`thumb-${index}`}
                                            />
                                        </div>
                                    )}
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>


                </div>

                {/* القسم الأيمن: تفاصيل المنتج */}
                <div className="w-full lg:w-1/2 flex flex-col space-y-6">

                    {/* Badges */}
                    <div className="flex gap-2">
                        <span className="bg-primary-100 text-primary-400 px-3 py-1 rounded-full text-xs ">{product.category.name}</span>
                        <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs ">{product.brand.name}</span>
                    </div>

                    <h1 className="text-xl font-bold text-[#003d29]">{product.title}</h1>

                    {/* التقييم */}
                    <div className="flex items-center gap-3">
                        <div className="flex text-yellow-400 text-xs gap-0.5">
                            <FontAwesomeIcon icon={faStar} />
                            <FontAwesomeIcon icon={faStar} />
                            <FontAwesomeIcon icon={faStar} />
                            <FontAwesomeIcon icon={faStarHalfStroke} />
                            <FontAwesomeIcon icon={faStarRegular} />
                        </div>
                        <span className="text-sm font-bold text-gray-400 text-[11px]">{product.ratingsAverage} ({product.ratingsQuantity} reviews)</span>
                    </div>

                    {/* السعر */}
                    <div className="flex items-center gap-4">
                        {product.priceAfterDiscount ? (
                            <>
                                <span className="text-2xl font-bold text-[#003d29]">{product.priceAfterDiscount} EGP</span>
                                <span className="text-lg text-gray-300 line-through">{product.price} EGP</span>
                                <span className="bg-[#ff3d3d] text-white text-[10px] font-bold px-2 py-1 rounded-md tracking-tighter">Save {Math.round((product.price - product.priceAfterDiscount) / product.price * 100)}%</span>
                            </>
                        ) : (
                            <>
                                <span className="text-2xl font-bold text-[#003d29]">{product.price} EGP</span>
                            </>
                        )}
                    </div>

                    <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-400 px-3 py-1 rounded-full w-fit">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse"></div>
                        {product.quantity > 0 ? (
                            <span className="text-xs font-bold uppercase">In Stock</span>

                        ) : (
                            <span className="text-xs font-bold uppercase">Out of Stock</span>
                        )}
                    </div>

                    <p className="text-sm text-gray-500 leading-relaxed font-medium">
                        {product.description}
                    </p>

                    <hr className="border-gray-100" />

                   
                    <div className="space-y-3">
                        <span className="text-sm font-bold text-[#003d29]">Quantity</span>
                        <div className="flex items-center gap-6">
                            <div className="flex items-center border border-gray-200 rounded-xl p-1 w-fit">
                                <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-[#20a354] transition-colors" onClick={() => handleUpdateCount(product._id, cartItem.count - 1)}>
                                    <FontAwesomeIcon icon={faMinus} />
                                </button>
                                <span className="w-12 text-center font-bold text-lg">{cartItem?.count}</span>
                                <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-[#20a354] transition-colors" onClick={() => handleUpdateCount(product._id, cartItem.count + 1)}>
                                    <FontAwesomeIcon icon={faPlus} />
                                </button>
                            </div>
                            <span className="text-sm font-bold text-gray-400">{product.quantity} available</span>
                        </div>
                    </div>

                    
                    <div className="bg-[#f9f9f9] rounded-2xl p-5 flex justify-between items-center">
                        <span className="text-gray-500 font-bold">Total Price:</span>
                        {product.priceAfterDiscount? <span className="text-xl font-bold text-[#20a354]">{product.priceAfterDiscount * cartItem?.count} EGP</span> : <span className="text-xl font-bold text-[#20a354]">{product.price * cartItem?.count} EGP</span>}
                    </div>

                   
                    <div className="flex gap-4 pt-4">
                        {isProductInCart ? (
                            <button className="flex-1 bg-[#ff3d3d] hover:bg-[#ff3d3d] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-green-100" onClick={() => handleRemoveItem(product._id)}>
                                <FontAwesomeIcon icon={faCartShopping} />
                                remove from cart
                            </button>
                        ) : (
                            <button className="flex-1 bg-[#20a354] hover:bg-[#1a8a46] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-green-100" onClick={() => handleAddToCart()}>
                                <FontAwesomeIcon icon={faCartShopping} />
                                Add to Cart
                            </button>
                        )}
                        <button className="flex-1 bg-[#0f172a] hover:bg-black text-white py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all active:scale-95">
                            <FontAwesomeIcon icon={faBolt} />
                            Buy Now
                        </button>
                    </div>

                    {/* أزرار ثانوية */}
                    <div className="flex gap-4 pt-2">
                        <button className="flex-1 border border-gray-200 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2" onClick={() => handelAddToWishlist()}>
                            <FontAwesomeIcon icon={faHeart} />
                            Add to Wishlist
                        </button>
                        <button className="w-14 border border-gray-200 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors">
                            <FontAwesomeIcon icon={faShareNodes} />
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}