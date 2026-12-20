import { Navigate } from 'react-router-dom'

export const Auth = ({ children}) => {
    const isLoggedin = true
  return isLoggedin ? children : <Navigate to="/" replace />
};
