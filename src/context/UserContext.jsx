import { createContext, useState } from "react";
import {useContext} from "react";
import { fetchTransactions } from "../helpers/axiosHelper";

export const UserContext = createContext(null)

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState({})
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
        <UserContext.Provider value={{ user, setUser, transactions, getTransactions}}>
            { children }
        </UserContext.Provider>
)
}

export const useUser = () => useContext(UserContext);