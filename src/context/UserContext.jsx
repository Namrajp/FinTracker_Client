import { createContext, useState } from "react";
import {useContext} from "react";
import { fetchTransactions } from "../helpers/axiosHelper";

export const UserContext = createContext(null)

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState({})
      const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
    const [transactions, setTransactions] = useState([])

    const getTransactions = async() => {
        // call axios fetchTransactions
        // const response = await fetchTransactions()
         const { status, transactions } = await fetchTransactions()

        /// receive data and mount to the transaction by
        // console.log(response);
        
        status === "success" && setTransactions(transactions)
    }
return (
        <UserContext.Provider value={{ user, setUser, transactions, getTransactions, show, setShow, handleClose, handleShow}}>
            { children }
        </UserContext.Provider>
)
}

export const useUser = () => useContext(UserContext);