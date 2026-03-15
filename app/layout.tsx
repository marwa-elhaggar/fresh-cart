import { ReactNode } from "react";
import "../styles/globals.css";
import Navbar from "@/component/shared/navbar";
import Footer from "@/component/shared/footer";
import Head from "next/head";
import { config, dom } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { Exo } from 'next/font/google';
import { ToastContainer, Bounce } from "react-toastify"
import Providers from "@/component/providers/providers";
import { verifyToken } from "@/features/auth/server/auth.action";
import { getLoggedUserCart } from "@/features/cart/actions/cart.action";
import { CartState } from "@/features/cart/store/cart.slice";
import { getLoggedUserWishlist } from "@/features/wishlist/actions/wishlist.action";
import { WishlistState } from "@/features/wishlist/store/wishlist.slice";

config.autoAddCss = false;

const exo = Exo({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-exo'
})
let cartState:CartState={
  numOfCartItems:0,
  cartId:null,
  products:[],
  totalCartPrice:0,
  isLoading:false,
  error:null
}
let wishlistState:WishlistState={
  wishlistItems:[],
  wishlistIds:[],
  loading:false,
  error:null,
  count:0
}
export default async function RootLayout({ children }: { children: ReactNode }) {
 
  
  const res = await verifyToken();
  console.log(res);
  if(res.isAuthenticated){
    const cart = await getLoggedUserCart();
    console.log("number of cart items",cart.numOfCartItems);
    cartState = {
      numOfCartItems:cart.numOfCartItems,
      cartId:cart.data._id,
      products:cart.data.products,
      totalCartPrice:cart.data.totalCartPrice,
      isLoading:false,
      error:null
      
    };

    const wishlist = await getLoggedUserWishlist();
    console.log("number of wishlist items",wishlist.count);
    
    wishlistState = {
      wishlistItems:wishlist.data,
      wishlistIds:wishlist.data.map((item: any) => item._id),
      loading:false,
      error:null,
      count:wishlist.count
      
    };

    
  }
  return (
    <html lang="en">
      <Head>
        <style>{dom.css()}</style>
      </Head>
      <body className={`${exo.className} bg-gray-50`}>

        <Providers preloadedState={
          {
          auth:res ,
          cart:cartState,
          wishlist:wishlistState
           
          
          }}>
          <Navbar />
          {children}
          <Footer />
          <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="light"
            transition={Bounce}
          />
        </Providers>

      </body>
    </html>
  );
}