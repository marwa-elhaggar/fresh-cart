import { getProducts } from "@/features/products/actions/product.action";
import {Product } from "@/features/products/types/products.type";
import ProductCard from "@/features/products/components/productCard";



export default async function FeaturedProducts() {
    const res = await getProducts();
    console.log(res);
    return (
       <>

       <section className="py-10">
        <div className="container mx-auto">
            <div className="flex item-center gap-3 my-8">

                <div className="h-8 w-1.5 bg-linear-gradient-to-b from-emerald-500 to-emerald-700 rounded-full"></div>
                <h2 className="text-3xl font-bold text-gray-800">Featured <span className="text-emerald-500">Products</span></h2>



            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  xl:grid-cols-5 gap-6">
                {res.data.map((product:Product) => (
                   <ProductCard key={product._id} product={product} />
                ))}
            </div>

        </div>


       </section>
       
       </>
    );
}