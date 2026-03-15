import { getProductById } from "../actions/product.action";
import ProductInfo from "../components/productDetails/productInfo";
import ProductTap from "../components/productDetails/productTap";
import Recommend from "../components/productDetails/recommend";
export default async function ProductDetails({productId}: {productId: string}) {
    const product = await getProductById(productId);
    console.log(product);
    return (
        <div>
            <ProductInfo product={product.data}></ProductInfo>
            <ProductTap product={product.data}></ProductTap>
            <Recommend categoryName={product.data.category.name}></Recommend>
        </div>
    );
}