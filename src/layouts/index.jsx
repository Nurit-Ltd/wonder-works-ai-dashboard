import { Outlet } from "react-router-dom";
import Navbar from "./navbar";

const RootLayout = () => {
  return (
    <main>
      <aside>sidebar</aside>
      <div>
        <header>
          <Navbar />
        </header>
        <Outlet />
      </div>
    </main>
  );
};

export default RootLayout;
