import Navbar from "../components/common/Navbar";

import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:py-10">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
