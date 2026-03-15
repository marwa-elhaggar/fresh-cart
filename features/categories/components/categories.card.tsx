import { Category } from "../types/category";
import Link from "next/link";
import { getCategoryProducts } from "../server/categories.action";
const CategoryCard = ({ category }: { category: Category }) => {
    const subcategories = getCategoryProducts(category._id);
    console.log(subcategories);
    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-4 transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer w-full h-full min-h-[220px]">

            {/* حاوية الصورة لتضمني مقاس موحد */}
            <div className="w-24 h-24 flex items-center justify-center p-2">
                <img
                    src={category.image}
                    alt={category.name}
                    className="max-w-full max-h-full object-contain"
                />
            </div>

            {/* اسم القسم بستايل مطابق للصورة */}
            <h3 className="font-bold text-[#001f3f] text-lg text-center leading-tight">
                {category.name}
            </h3>

            <Link href={`/categories/${category._id}`}>
                <button className="bg-linear-to-r from-[#20a354] to-[#1a8c47] text-white rounded-lg px-4 py-2 shadow-sm cursor-pointer hover:bg-gray-100 transition-colors">
                    View Products
                </button>
            </Link>
        </div>
    );
};

export default CategoryCard;
