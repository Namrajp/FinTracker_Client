import { createContext, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter } from "react-router-dom";

export const UserContext = createContext(null)
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UserContext.Provider value={{ name: "Namraj", Address: "Sydney"}}>

    <BrowserRouter>
      <App />
    </BrowserRouter>
    </UserContext.Provider>
  </StrictMode>,
);
