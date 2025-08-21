// src/components/Sidebar.jsx
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Recent", path: "/recent" },
    { name: "Starred", path: "/starred" },
    { name: "Trash", path: "/trash" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <aside className="w-64 bg-gray-100 h-screen p-4">
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `block p-2 rounded ${
                isActive ? "bg-blue-600 text-white" : "text-gray-800"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </ul>
    </aside>
  );
}
