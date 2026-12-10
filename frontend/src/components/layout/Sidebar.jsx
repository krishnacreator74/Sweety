import { NavLink } from "react-router-dom";
import { LayoutDashboard, ChartLine, HeartPulse, LogOut } from "lucide-react";

function Sidebar({ user, onLogout }) {
  const navItems = [
    {
      title: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Reports",
      path: "/reports",
      icon: ChartLine,
    },
  ];

  return (
    <aside className="w-[260px] h-screen bg-[#f8faf7] border-r border-gray-200 p-3 flex flex-col shrink-0">
      {/* Branding */}
      <div className="flex items-center gap-3 px-2 py-3 mb-6">
        <div className="w-9 h-9 rounded-lg bg-green-700 flex items-center justify-center">
          <HeartPulse className="text-white w-5 h-5" />
        </div>

        <div>
          <h1 className="font-semibold text-gray-900">Sweety</h1>
          <p className="text-[10px] tracking-wider text-gray-500">
            GLUCOSE TRACKER
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 flex flex-col gap-1">
        <p className="text-[11px] font-semibold tracking-wider text-gray-400 px-3 mb-2">
          OVERVIEW
        </p>

        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
                  isActive
                    ? "bg-green-100 text-green-800 font-medium"
                    : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                }`
              }
            >
              <Icon size={17} strokeWidth={1.7} />
              {item.title}
            </NavLink>
          );
        })}
      </div>

      {/* User section */}
      <div className="border-t border-gray-200 pt-4">
        <div className="flex items-center gap-3 px-2 mb-4">
          <div className="w-9 h-9 rounded-full bg-green-100 text-green-800 flex items-center justify-center font-semibold">
            {user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">
              {user?.name || "Your account"}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {user?.email || "Account details"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut size={17} />
          Log out
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
