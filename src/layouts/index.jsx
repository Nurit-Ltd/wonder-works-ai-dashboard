import { Outlet } from "react-router-dom";
import SubscriptionModal from "../components/shared/subscription-modal";
import Navbar from "./navbar";
import Sidebar from "./sidebar";
import SetupInterviewHelper from "../components/shared/setup-interview-helper";
import SmartInterviewUpcomingModal from "../components/shared/smart-edit-interview";
import DeleteInterviewUpcomingModal from "../components/shared/delete-interview-upcoming";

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
    </>
  );
};

export default RootLayout;
