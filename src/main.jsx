import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { ModalProvider } from "./context/modal-context";
import { SubscriptionProvider } from "./context/subscriptions-context";
import { router } from "./routes";
import "./styles/index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SubscriptionProvider>
      <ModalProvider>
        <RouterProvider router={router} />
      </ModalProvider>
    </SubscriptionProvider>
  </StrictMode>
);
