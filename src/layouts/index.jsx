import { Outlet } from "react-router-dom";
import AiPoweredMeetingSupportEditModal from "../components/shared/ai-powered-meeting-edit";
import DeleteAiPoweredMeetingModal from "../components/shared/delete-ai-powered-meeting";
import DeleteInterviewUpcomingModal from "../components/shared/delete-interview-upcoming";
import SetupInterviewHelper from "../components/shared/setup-interview-helper";
import SmartInterviewUpcomingModal from "../components/shared/smart-edit-interview";
import SubscriptionModal from "../components/shared/subscription-modal";
import Navbar from "./navbar";
import Sidebar from "./sidebar";

const RootLayout = () => {
  return (
    <>
      <header className="fixed top-0 max-w-[1920px] w-full z-50">
        <Navbar />
      </header>
      <div className="xl:flex">
        <Sidebar />
        <section className="xl:flex-1 container_fluid pt-24 lg:pt-[100px] bg-alabaster xl:ml-[236px] min-h-screen">
          <Outlet />
        </section>
      </div>
      <SubscriptionModal />
      <SetupInterviewHelper />
      <SmartInterviewUpcomingModal />
      <DeleteInterviewUpcomingModal />
      <AiPoweredMeetingSupportEditModal />
      <DeleteAiPoweredMeetingModal />
    </>
  );
};

export default RootLayout;
