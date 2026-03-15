import Slider from "../component/slider";
import PromoBanner from "../component/promoBanner";
import OurCategories from "../component/ourCategories";
import DealsBanners from "../component/dealsBanners";
import FeaturedProducts from "../component/featuredProducts";
import NewsLetter from "../component/newsLetter";

export default function HomeScreen() {
    return (
        <div className="flex flex-col gap-8">
            <Slider></Slider>
            <PromoBanner></PromoBanner>
            <OurCategories></OurCategories>
            <DealsBanners></DealsBanners>   
            <FeaturedProducts></FeaturedProducts>
            <NewsLetter></NewsLetter>

        </div>
    );
}