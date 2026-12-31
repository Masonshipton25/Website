import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionProvider } from "./context/MotionContext.jsx";

import "../css/styles.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
   <StrictMode>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
         <MotionProvider>
            <App />
         </MotionProvider>
      </BrowserRouter>
   </StrictMode>,
);