import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts";
import DashboardMain from "../pages/dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <DashboardMain />,
      },
    ],
  },
  {
    path: "*",
    element: <div>404</div>,
  },
]);
