import { Outlet } from "react-router-dom";
import InterviewNavbar from "./interview-navbar";

const InterviewLayout = () => {
  return (
    <>
      <InterviewNavbar />
      <section className="container_fluid py-8  bg-alabaster min-h-screen">
        <Outlet />
      </section>
    </>
  );
};

export default InterviewLayout;
