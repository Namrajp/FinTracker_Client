import { Navigate } from 'react-router-dom'
import { useUser } from '../context/UserContext';

export const Auth = ({ children}) => {
    // const isLoggedin = false 
    const { user } = useUser();
  return user?._id ? children : <Navigate to="/" replace />
   return  isLoggedin ? children : <Navigate to="/" replace />
};
