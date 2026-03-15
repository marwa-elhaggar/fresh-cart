import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBoxOpen } from "@fortawesome/free-solid-svg-icons";
import CategoryCard from "../components/categories.card";
import  getCategories  from "@/features/categories/server/categories.action"

import { Category } from "../types/category";

export default async function CategoriesScreen() {
    const categoriesData = await getCategories();
    console.log(categoriesData);
    return (
        <>
         <div className="banner mt-10 w-full h-full bg-green-600/90 flex items-center py-12 ">
                <div className="container mx-auto flex flex-col gap-4 ">
                    <h2 className="text-4xl font-bold text-white uppercase">
                        <FontAwesomeIcon icon={faBoxOpen} className="text-white p-2 rounded-lg bg-white/10" />
                        all categories</h2>
                    <p className="text-white">Explore our wide range of categories and find the perfect item for you.</p>
                </div>
            </div>
       <div className="bg-[#f8f9fa] min-h-screen py-16 px-4 md:px-8">

         
      <div className="container mx-auto">
        
        {/* عنوان اختياري للقسم */}
        {/* <h2 className="text-3xl font-black text-[#001f3f] mb-12 tracking-tight">Shop by Category</h2> */}

        {/* الشبكة المتجاوبة (Responsive Grid) */}
        {/* تبدأ بـ 2 كولوم في الموبايل، وتزيد تدريجياً لـ 5 كولوم في الشاشات الكبيرة */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
          
          {/* هنا يتم استخدام الـ Map لتكرار الكروت */}
          {categoriesData.data.map((category: Category) => (
            <CategoryCard key={category._id} category={category} />
          ))}

        </div>
      </div>
    </div>
    </>
    );
}