import FeaturedProducts from "@/features/home/component/featuredProducts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBoxOpen } from "@fortawesome/free-solid-svg-icons";
import { getProducts } from "@/features/products/actions/product.action";
import { Product } from "../types/products.type";
import ProductCard from "../components/productCard";
export default async function ProductsScreen() {

    const res = await getProducts();
    console.log(res);
    return (
        <div>
            <div className="banner mt-10 w-full h-full bg-green-600/90 flex items-center py-12 ">
                <div className="container mx-auto flex flex-col gap-4 ">
                    <h2 className="text-4xl font-bold text-white uppercase">
                        <FontAwesomeIcon icon={faBoxOpen} className="text-white p-2 rounded-lg bg-white/10" />
                        all products</h2>
                    <p className="text-white">Explore our wide range of products and find the perfect item for you.</p>
                </div>
            </div>
            <p className="text-gray-600 mt-4 container mx-auto">{res.data.length} products found</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  xl:grid-cols-5 gap-6 container mx-auto mt-10">
                {res.data.map((product: Product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        </div>
    );
}