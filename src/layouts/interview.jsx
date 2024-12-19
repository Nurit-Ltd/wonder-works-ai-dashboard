import { Outlet } from "react-router-dom";
import InterviewNavbar from "./interview-navbar";

const InterviewLayout = () => {
  return (
    <>
      <InterviewNavbar />
      <section className="container_fluid pt-24 pb-6 lg:pt-[100px] bg-alabaster min-h-screen">
        <Outlet />
      </section>
    </>
  );
};

export default InterviewLayout;
