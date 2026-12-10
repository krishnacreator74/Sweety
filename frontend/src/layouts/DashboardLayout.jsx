import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-[#f3f5f1]">
      <Sidebar />

      <main className="flex-1 min-w-0 p-8 lg:p-10">
        <div className="max-w-7xl mx-auto w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
