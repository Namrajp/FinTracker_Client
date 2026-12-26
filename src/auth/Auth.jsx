import { Navigate, useLocation } from 'react-router-dom'
import { useUser } from '../context/UserContext';

export const Auth = ({ children}) => {
    const location = useLocation()
  // console.log(location);
  
    // const isLoggedin = false 
    const { user } = useUser();
  return user?._id ? children : <Navigate to="/" replace 
  state={{from: location}}
  />
   return  isLoggedin ? children : <Navigate to="/" replace />
};
