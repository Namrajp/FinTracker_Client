import { getUser } from "../helpers/axiosHelper"

export const autoLogin = async() => {
    const accessJWT = localStorage.getItem('accessJWT')
    if (accessJWT) {
        // call api to get user

        const response = await getUser();
        console.log(response);
        
        // mount user in the state  // as soon as app renders. in useEffect in app comp
    }
}