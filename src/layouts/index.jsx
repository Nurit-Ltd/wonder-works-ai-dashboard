import { Outlet } from "react-router-dom";

const RootLayout = () => {
  return (
    <main>
      <aside>sidebar</aside>
      <div>
        <header>header</header>
        <Outlet />
      </div>
    </main>
  );
};

export default RootLayout;
