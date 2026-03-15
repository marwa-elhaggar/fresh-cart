import getCategories from "@/features/categories/server/categories.action";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import Image from "next/image";

export default async function OurCategories() {
    const categories = await getCategories();
    console.log(categories.data);
    return (
        <div>
           <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-8 bg-[#10b981] rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-800">
              Shop By <span className="text-[#10b981]">Category</span>
            </h2>
          </div>
          
          <Link 
            href="/categories" 
            className="flex items-center gap-2 text-[#10b981] font-semibold hover:gap-3 transition-all underline-offset-4 hover:underline"
          >
            View All Categories <FontAwesomeIcon icon={faArrowRight} size="sm" />
          </Link>
        </div>

        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories?.data.map((category) => (
            <Link 
              key={category._id} 
              href={`/categories/${category.slug}`}
              className="group flex flex-col items-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:border-[#10b981]/20 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative w-32 h-32 mb-4 overflow-hidden rounded-full bg-gray-50 border-4 border-white shadow-inner group-hover:scale-110 transition-transform duration-500">
                <Image
                  src={category.image}
                  alt={category.name}
                 fill
                 unoptimized
                  className="object-cover"
                />
              </div>
              
              {/* Category Name */}
              <h3 className="text-gray-700 font-bold text-center group-hover:text-[#10b981] transition-colors">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
        
      </div>
    </section>
        </div>
    );
}