import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

export default function Search() {
    return (
        <div>
            <input type="text" placeholder="Search for products" className=" form-control min-w-80 rounded-full bg-gray-100  focus:outline-none focus:border-primary-600 " />
            <button className=" px-2   absolute right-0 top-0 h-full bg-primary-600 text-white rounded-full  w-12  ">
                <FontAwesomeIcon icon={faSearch} />
            </button>
        </div>
    );
}