import ProductDetails from "@/features/products/screens/productDetails.screen";
interface ProductDetailsPageProps {
    params: Promise<{id: string}>;
}
export default async function ProductDetailsPage({params}: ProductDetailsPageProps) {
    const {id} = await params;
    return (
        <div>
           <ProductDetails productId={id}></ProductDetails>
        </div>
    );
}