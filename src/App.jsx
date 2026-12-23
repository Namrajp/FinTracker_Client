import "./App.css";
import { ToastContainer, toast } from "react-toastify";
import { Routes, Route } from "react-router-dom";
import { Login } from "./pages/Login";
import { SignUp } from "./pages/SignUp";
import { Dashboard } from "./pages/Dashboard";
import { Transaction } from "./pages/Transaction";
import { Auth } from "./auth/Auth"
import { DefaultLayout } from "./components/layout/DefaultLayout"
import { autoLogin } from "./util/users";
import { useUser } from "./context/UserContext";
import { useEffect } from "react";

const financialTips = [
  {
    tip: "Investing",
    quote:
      "The stock market is designed to transfer money from the Active to the Patient.",
    expert: "Warren Buffett",
  },
  {
    tip: "Financial Education",
    quote: "An investment in knowledge pays the best interest.",
    expert: "Benjamin Franklin",
  },
  {
    tip: "Research",
    quote: "Know what you own, and know why you own it.",
    expert: "Peter Lynch",
  },
  {
    tip: "Patience",
    quote:
      "The big money is not in the buying and selling, but in the waiting.",
    expert: "Charlie Munger",
  },
  {
    tip: "Index Investing",
    quote: "Don't look for the needle in the haystack. Just buy the haystack.",
    expert: "John C. Bogle",
  },
  {
    tip: "Risk Management",
    quote: "Risk comes from not knowing what you're doing.",
    expert: "Warren Buffett",
  },
  {
    tip: "Saving",
    quote: "Beware of little expenses; a small leak will sink a great ship.",
    expert: "Benjamin Franklin",
  },
  {
    tip: "Long-term Investing",
    quote:
      "Invest for the long haul. Don't get too greedy and don't get too scared.",
    expert: "Shelby M.C. Davis",
  },
  {
    tip: "Value Investing",
    quote:
      "The intelligent investor is a realist who sells to optimists and buys from pessimists.",
    expert: "Benjamin Graham",
  },
  {
    tip: "Consistency",
    quote:
      "Regardless of what happens in the markets, stick to your investment program.",
    expert: "John C. Bogle",
  },
];
function App() {

  toast.success("Wow so easy!");

  const { user, setUser } = useUser();

  useEffect(() => {
    !user._id && updateUser()
  }, [user._id])

 
  const updateUser = async () => {
    const user = await  autoLogin()
    console.log(user);
    
  }

  return (
    <div className="wrapper">
      <Routes>
        <Route path="/" element={<DefaultLayout />}>

            <Route index element={<Login />} />
            <Route path="signup" element={<SignUp />} />
                        <Route path="dashboard" element={<Dashboard />} />
            <Route path="transaction" element={<Transaction />} />


        </Route>
        <Route path="/dashboard" element={
          <Auth>
            <Dashboard />

          </Auth>

          } />
        <Route path="/transaction" element={
          <Auth>

            <Transaction />
          </Auth>

          } />
      </Routes>
      <ToastContainer />
    </div>
  );
}

export default App;
