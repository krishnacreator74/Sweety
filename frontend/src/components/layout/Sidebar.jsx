import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ChartLine,
  HeartPulse,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

function Sidebar({ user, onLogout }) {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { title: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { title: "Reports", path: "/reports", icon: ChartLine },
  ];

  return (
    <aside
      className={`sticky top-0 h-screen self-start bg-[#f8faf7] border-r border-gray-200 p-3 flex flex-col shrink-0 transition-all duration-300 ${
        collapsed ? "w-[76px]" : "w-[260px]"
      }`}
    >
      <div className="flex items-center justify-between px-2 py-3 mb-6">
        {!collapsed ? (
          <>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-green-700 flex items-center justify-center shrink-0">
                <HeartPulse className="text-white w-5 h-5" />
              </div>

              <div>
                <h1 className="font-semibold text-gray-900">Sweety</h1>
                <p className="text-[10px] tracking-wider text-gray-500">
                  GLUCOSE TRACKER
                </p>
              </div>
            </div>

            <button
              onClick={() => setCollapsed(true)}
              className="p-2 rounded-md hover:bg-gray-100 text-gray-500"
            >
              <PanelLeftClose size={18} />
            </button>
          </>
        ) : (
          <div className="relative w-9 h-9 mx-auto group">
            {/* Logo */}
            <div className="absolute inset-0 rounded-lg bg-green-700 flex items-center justify-center transition-opacity duration-150 group-hover:opacity-0">
              <HeartPulse className="text-white w-5 h-5" />
            </div>

            {/* Expand button */}
            <button
              onClick={() => setCollapsed(false)}
              className="absolute inset-0 w-full h-full rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
            >
              <PanelLeftOpen size={18} />
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col gap-1">
        {!collapsed && (
          <p className="text-[11px] font-semibold tracking-wider text-gray-400 px-3 mb-2">
            OVERVIEW
          </p>
        )}

        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              title={collapsed ? item.title : ""}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md text-sm ${
                  isActive
                    ? "bg-green-100 text-green-800 font-medium"
                    : "text-gray-500 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={17} />
              {!collapsed && item.title}
            </NavLink>
          );
        })}
      </div>

      <div className="border-t border-gray-200 pt-4">
        {!collapsed && (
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
        )}

        <button
          type="button"
          onClick={onLogout}
          title={collapsed ? "Log out" : ""}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm text-red-600 hover:bg-red-50"
        >
          <LogOut size={17} />
          {!collapsed && "Log out"}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
