import { createBrowserRouter } from "react-router-dom";
import { routes } from "../constants/pathnames.constant";
import RootLayout from "../layouts";
import InterviewLayout from "../layouts/interview";
import DashboardMainPro from "../pages/(pro-plan)/home";
import InterviewHelperPage from "../pages/(pro-plan)/interview-helper";
import InterviewMeetingInAction from "../pages/(pro-plan)/interview-meeing-in-action";
import InterviewMeetingLoaded from "../pages/(pro-plan)/interview-meeting-loaded";
import MeetingAssistantPage from "../pages/(pro-plan)/meeting-assistant";
import SettingPage from "../pages/(pro-plan)/setting-page";
import YourResumePage from "../pages/(pro-plan)/your-resume";
import YourRolePage from "../pages/(pro-plan)/your-role";
import AddRoleInterviewHelperPage from "../pages/add-role-interview-helper";
import DashboardMain from "../pages/dashboard";
import FillManuallyPage from "../pages/fill-manually";
import LoginPage from "../pages/login";
import ErrorPage from "../pages/not-found";
import ReportReview from "../pages/report-interview";
import RoleSelectionPage from "../pages/role-selection";
import SingUpPage from "../pages/sign-up";
import UploadResumePage from "../pages/upload-resume";

export const router = createBrowserRouter([
  {
    path: routes.home,
    element: <RootLayout />,
    children: [
      // free plan
      {
        path: routes.dashboard,
        element: <DashboardMain />,
      },
      {
        path: routes.addRoleInterviewHelper,
        element: <AddRoleInterviewHelperPage />,
      },
      // pro plan
      {
        path: routes.subscriptions,
        element: <DashboardMainPro />,
      },
      {
        path: routes.meetingAssistant,
        element: <MeetingAssistantPage />,
      },
      {
        path: routes.interviewHelper,
        element: <InterviewHelperPage />,
      },

      {
        path: routes.role,
        element: <YourRolePage />,
      },
      {
        path: routes.resume,
        element: <YourResumePage />,
      },
      {
        path: routes.settings,
        element: <SettingPage />,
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
    path: routes.interview,
    element: <InterviewLayout />,
    children: [
      {
        path: routes.interviewMeetingLoaded,
        element: <InterviewMeetingLoaded />,
      },
      {
        path: routes.interviewMeetingInAction,
        element: <InterviewMeetingInAction />,
      },
    ],
  },
  {
    path: routes.report,
    element: <ReportReview />,
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
]);
