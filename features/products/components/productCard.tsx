"use client"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart, faEye , faStar} from "@fortawesome/free-regular-svg-icons";
import { faArrowsRotate , faHeart as faHeartSolid , faPlus, } from "@fortawesome/free-solid-svg-icons";
import { useState,useEffect } from "react";
import { Product } from "../types/products.type";
import { useRouter } from "next/navigation";
import { addToCart, getLoggedUserCart } from "@/features/cart/actions/cart.action";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { cartActions, setLoading } from "@/features/cart/store/cart.slice";
import { setCart } from "@/features/cart/store/cart.slice";
interface ProductCardProps {
    product: Product;
}

export default function ProductCard({product}:ProductCardProps) {
    const dispatch = useDispatch();
   

    const handleAddToCart = async() => {
        
       try {
          const response = await addToCart(product._id);
          console.log(response);
        if(response.status === "success"){
            toast.success(response.message);
            const cartInfo= await getLoggedUserCart();
            
           
            dispatch(setCart(cartInfo));
            

           
           

        }
       } catch (error) {
           console.log(error);
       }
        
    }
    const router = useRouter();


    const[isHeartClicked,setIsHeartClicked] = useState(false);


    return (
       <div className="group relative  rounded-lg border border-gray-100 bg-white p-2 shadow-sm hover:shadow-md font-sans hover:scale-100 hover:translate-y-[-5px] hover:shadow-gray-100 transition-all duration-300">
      
      {/* Discount Badge */}
      {product.priceAfterDiscount && (
        <div className="absolute left-3 top-5 z-10 rounded bg-red-500 px-2 py-1 text-xs font-bold text-white">
          -{Math.round((product.price - product.priceAfterDiscount) / product.price * 100)}%
        </div>
      )}

      {/* Action Buttons (Right Side) */}
      <div className="absolute right-3 top-3 z-10 flex flex-col gap-2   ">
        <button className="rounded-full border border-gray-100 bg-white p-2  " >
          {isHeartClicked ? (
            <FontAwesomeIcon icon={faHeartSolid} className="text-red-500 "  onClick={()=>{setIsHeartClicked(false)}} aria-label="Remove from Wishlist" />
          ) : (
            <FontAwesomeIcon icon={faHeart} className="text-gray-500 hover:text-red-500 transition-colors duration-100"  onClick={()=>{setIsHeartClicked(true)}} aria-label="Add to Wishlist"/>
          )}
        </button>
        <button className="rounded-full border border-gray-100 bg-white p-2" aria-label="Compare">
          <FontAwesomeIcon icon={faArrowsRotate} className="text-gray-500 hover:text-primary-600 transition-colors duration-200" />
        </button>
        <button className="rounded-full border border-gray-100 bg-white p-2 hover:text-primary-600 transition-colors duration-200" aria-label="View Product" onClick={()=>{
            router.push(`/products/${product._id}`);
        }}>
            <FontAwesomeIcon icon={faEye} />
         
        </button>
      </div>

      {/* Image Container */}
      <div className="mb-4 flex h-64 items-center justify-center rounded-md overflow-hidden relative">
        <img 
          src={product.imageCover} 
          alt={product.title}
          className="h-full w-full object-contain mix-blend-multiply "
        />
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <p className="text-sm text-slate-500">{product.category.name}</p>
        <h3 className="line-clamp-2 text-md font-semibold text-gray-700 ">
          {product.title}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1 text-sm">
          <div className="flex text-yellow-400 gap-0.5 "  >
           {Array.from({length:5}).map((_,key) => (

            <FontAwesomeIcon key={key} icon={faStar}  />
           ))}
          </div>
          <span className="text-gray-400 ml-1">{product.ratingsAverage} ({product.ratingsQuantity})</span>
        </div>

        {/* Price and Add Button */}
        <div className="flex items-center justify-between pt-3">
          <div className="flex gap-2 items-center">
            <span className={`text-lg font-bold text-gray-700 ${product.priceAfterDiscount ? "text-primary-600" : ""}`}>{product.priceAfterDiscount ? product.priceAfterDiscount : product.price} EGP</span>
            {product.priceAfterDiscount && (
                <span className="text-sm text-gray-400 line-through leading-none">{product.price} EGP</span>
            )}
            
          </div>
          <button className="rounded-full bg-[#20a354] w-10 h-10 flex items-center justify-center text-white hover:bg-[#1a8a46] transition-colors shadow-lg shadow-green-100" onClick={handleAddToCart}>
            <FontAwesomeIcon icon={faPlus} />
          </button>
        </div>
      </div>
    </div>
    );
}