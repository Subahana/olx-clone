import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import "flowbite";
import { AuthProvider } from "./Components/Context/Auth.jsx";
import { ItemsContextProvider } from "./Components/Context/Items.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ItemsContextProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ItemsContextProvider>
    </BrowserRouter>
  </StrictMode>
);
