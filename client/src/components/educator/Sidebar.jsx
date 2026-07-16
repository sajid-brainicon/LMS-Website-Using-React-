import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const menuItems = [
  // `end` so "Dashboard" is only active on /educator itself, not on every
  // child route underneath it.
  { name: "Dashboard", path: "/educator", icon: assets.home_icon, end: true },
  { name: "Add Course", path: "/educator/add-course", icon: assets.add_icon },
  { name: "My Courses", path: "/educator/my-courses", icon: assets.my_course_icon },
  {
    name: "Student Enrolled",
    path: "/educator/student-enrolled",
    icon: assets.person_tick_icon,
  },
];

const Sidebar = () => {
  const { isEducator } = useContext(AppContext);

  if (!isEducator) return null;

  return (
    // Icons only under md, full labels above it — the sidebar never collapses
    // to nothing, so the nav is reachable on a phone without a hamburger.
    <aside className="min-h-screen w-16 shrink-0 border-r border-gray-500/20 py-2 md:w-64">
      <nav aria-label="Educator">
        <ul className="flex flex-col">
          {menuItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                end={item.end}
                title={item.name}
                className={({ isActive }) =>
                  `flex items-center justify-center gap-3 py-3.5 md:justify-start md:px-6 ${
                    isActive
                      ? "border-r-[6px] border-blue-600 bg-blue-50 text-blue-700"
                      : "border-r-[6px] border-transparent text-gray-600 hover:bg-gray-100/90"
                  }`
                }
              >
                <img src={item.icon} alt="" className="h-6 w-6 shrink-0" />
                <span className="hidden md:block">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;