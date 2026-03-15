import { removeToken } from "../server/auth.action";
import { setUser } from "../store/auth.slice";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

export default  function useLogOut(){
    const router = useRouter();
const dispatch = useDispatch();
    
const logOut = async () => {
    await removeToken();
    dispatch(setUser({isAuthenticated:false , user:null }))
    router.push("/login");
    router.refresh();
}
   return {logOut}
}