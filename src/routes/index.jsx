import { createBrowserRouter } from "react-router-dom";
import { routes } from "../config/pathnames.config";
import RootLayout from "../layouts";
import DashboardMain from "../pages/dashboard";
import FillManuallyPage from "../pages/fill-manually";
import LoginPage from "../pages/login";
import RoleSelectionPage from "../pages/role-selection";
import SingUpPage from "../pages/sign-up";
import UploadResumePage from "../pages/upload-resume";
import DashboardMainPro from "../pages/(pro-plan)/home";

export const router = createBrowserRouter([
  {
    path: routes.home,
    element: <RootLayout />,
    children: [
      {
        path: routes.dashboard,
        element: <DashboardMain />,
      },
      {
        path: routes.subscriptions,
        element: <DashboardMainPro />,
      },
    ],
  },
  {
    path: routes.signup,
    element: <SingUpPage />,
  },
  {
    path: routes.login,
    element: <LoginPage />,
  },
  {
    path: routes.roleSelection,
    element: <RoleSelectionPage />,
  },
  {
    path: routes.uploadResume,
    element: <UploadResumePage />,
  },
  {
    path: routes.fillManually,
    element: <FillManuallyPage />,
  },
  {
    path: "*",
    element: <div>404</div>,
  },
]);
