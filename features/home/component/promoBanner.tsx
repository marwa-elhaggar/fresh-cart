
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShieldHalved, faTruck ,faHeadset , faArrowRotateLeft} from '@fortawesome/free-solid-svg-icons';


export default function PromoBanner() {
    return (
        <>
            <div className="cards container mx-auto h-[100px] grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 p-2 gap-4 mb-10 ">

                <div className="card  h-full bg-white flex items-center justify-center gap-2 p-2 rounded-lg shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-center bg-blue-500/20 text-blue-500  rounded-full p-2 ">
                        <FontAwesomeIcon icon={faTruck} />

                    </div>
                    <div>
                        <h3>Free Shipping</h3>
                        <span className="text-gray-500  text-sm">On orders over 500 EGP</span>
                    </div>
                </div>
                <div className="card  h-full bg-white flex items-center justify-center gap-2 p-2 rounded-lg shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-center bg-green-500/20 text-green-500  rounded-full p-2 ">
                       <FontAwesomeIcon icon={faShieldHalved} />

                    </div>
                    <div>
                        <h3>Secure Payment</h3>
                        <span className="text-gray-500  text-sm">
                            100% secure transactions</span>
                    </div>
                </div>
                <div className="card  h-full bg-white flex items-center justify-center gap-2 p-2 rounded-lg shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-center bg-red-500/20 text-red-500  rounded-full p-2 ">
                       <FontAwesomeIcon icon={faArrowRotateLeft} />

                    </div>
                    <div>
                        <h3>Free Shipping</h3>
                        <span className="text-gray-500  text-sm">On orders over 500 EGP</span>
                    </div>
                </div>
                <div className="card  h-full bg-white flex items-center justify-center gap-2 p-2 rounded-lg shadow-lg hover:shadow-xl transition-all">
                    <div className="flex items-center bg-violet-500/20 text-violet-500  rounded-full p-2 ">
                       <FontAwesomeIcon icon={faHeadset} />

                    </div>
                    <div>
                        <h3>Free Shipping</h3>
                        <span className="text-gray-500  text-sm">On orders over 500 EGP</span>
                    </div>
                </div>
            </div>
        </>
    )
}