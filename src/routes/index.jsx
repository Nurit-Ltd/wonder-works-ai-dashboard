import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts";
import DashboardMain from "../pages/dashboard";
import FillManuallyPage from "../pages/fill-manually";
import LoginPage from "../pages/login";
import RoleSelectionPage from "../pages/role-selection";
import SingUpPage from "../pages/sign-up";
import UploadResumePage from "../pages/upload-resume";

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
    path: "/sign-up",
    element: <SingUpPage />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/role-selection",
    element: <RoleSelectionPage />,
  },
  {
    path: "/upload-resume",
    element: <UploadResumePage />,
  },
  {
    path: "/fill-manually",
    element: <FillManuallyPage />,
  },
  {
    path: "*",
    element: <div>404</div>,
  },
]);
