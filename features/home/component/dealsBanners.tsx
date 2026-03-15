import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

    export default function DealsBanners() {
        return (
      <section className="container mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row gap-6">
        
       
        <div className="relative flex-1 overflow-hidden rounded-2xl p-8 text-white shadow-lg bg-linear-to-br from-[#00b894] to-[#009432] min-h-[280px] flex flex-col justify-center group">
          
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/5 rounded-full blur-xl"></div>

          
          <div className="flex items-center mb-4">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-2">
              🔥 Deal of the Day
            </span>
          </div>

          <h2 className="text-3xl font-bold mb-2 leading-tight">Fresh Organic Fruits</h2>
          <p className="text-white/80 text-sm mb-6 max-w-[250px]">Get up to 40% off on selected organic fruits</p>

          <div className="flex items-baseline gap-4 mb-8">
            <span className="text-4xl font-black">40% OFF</span>
            <span className="text-[10px] text-white/70 uppercase">Use code: <span className="text-white font-mono font-bold">ORGANIC40</span></span>
          </div>

          <div>
            <button className="bg-white text-gray-900 px-6 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 hover:shadow-lg transition-all active:scale-95">
              Shop Now
              <FontAwesomeIcon icon={faArrowRight} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* البطاقة الثانية: الخضروات */}
        <div className="relative flex-1 overflow-hidden rounded-2xl p-8 text-white shadow-lg bg-linear-to-br from-[#f0932b] to-[#eb4d4b] min-h-[280px] flex flex-col justify-center group">
          {/* الدوائر الزخرفية في الخلفية */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/5 rounded-full blur-xl"></div>

          {/* Tag */}
          <div className="flex items-center mb-4">
            <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-2">
              ✨ New Arrivals
            </span>
          </div>

          <h2 className="text-3xl font-bold mb-2 leading-tight">Exotic Vegetables</h2>
          <p className="text-white/80 text-sm mb-6 max-w-[250px]">Discover our latest collection of premium vegetables</p>

          <div className="flex items-baseline gap-4 mb-8">
            <span className="text-4xl font-black">25% OFF</span>
            <span className="text-[10px] text-white/70 uppercase">Use code: <span className="text-white font-mono font-bold">FRESH25</span></span>
          </div>

          <div>
            <button className="bg-white text-gray-900 px-6 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 hover:shadow-lg transition-all active:scale-95">
              Explore Now
              <FontAwesomeIcon icon={faArrowRight} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </section>
        );
    }