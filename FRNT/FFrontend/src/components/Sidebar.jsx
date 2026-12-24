
import { NavLink } from "react-router-dom";
import {
  House,
  Map,
  Ticket,
  Clock,
  Settings,
  CircleHelp,
} from "lucide-react";
import Brand from "./Brand";

const menu = [
  { name: "Plan Journey", path: "/dashboard", icon: House },
  { name: "Live Map", path: "/dashboard/live-map", icon: Map },
  { name: "Bookings", path: "/dashboard/bookings", icon: Ticket },
  { name: "Trip History", path: "/dashboard/trip-history", icon: Clock },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <Brand />

      <nav className="sidebar-menu">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={17} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/dashboard/settings" className="sidebar-link">
          <Settings size={17} />
          <span>Settings</span>
        </NavLink>

        <NavLink to="/dashboard/help" className="sidebar-link">
          <CircleHelp size={17} />
          <span>Help & Support</span>
        </NavLink>
      </div>

      <div className="sidebar-mountains">
        <div className="mountain m1" />
        <div className="mountain m2" />
        <div className="mountain m3" />
      </div>
    </aside>
  );
}
