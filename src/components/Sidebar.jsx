import { NavLink } from "react-router-dom";
import { FaHome, FaVideo, FaCog, FaChartBar, FaClock } from "react-icons/fa";

const Sidebar = () => {
  const menu = [
    { name: "Home", icon: <FaHome />, path: "/" },
    { name: "Mock Interview", icon: <FaVideo />, path: "/mock" },
    { name: "Processing", icon: <FaCog />, path: "/processing" },
    { name: "Feedback Report", icon: <FaChartBar />, path: "/feedback" },
    { name: "Reports History", icon: <FaClock />, path: "/reports" },
  ];

  return (
    <aside className="fixed left-0 top-0 w-60 h-full bg-white border-r border-gray-200 flex flex-col justify-between p-6">
      <div>
        <h2 className="text-xl font-bold mb-8">Face2Phrase</h2>

        <nav className="space-y-3 text-gray-600">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-2 py-2 rounded-md cursor-pointer 
                ${isActive ? "bg-blue-100 text-blue-600 font-semibold" : "hover:bg-gray-100"}`
              }
            >
              {item.icon} {item.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-3 mt-6">
        <img src="https://i.pravatar.cc/40" className="w-10 h-10 rounded-full" alt="profile" />
        <div>
          <p className="text-sm font-semibold">Jordan Lee</p>
          <p className="text-xs text-gray-500">jordan@example.com</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
