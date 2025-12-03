import React, { useState } from "react";
import {
  Minimize2,
  User,
  UsersRound,
  Earth,
  ClipboardList,
  ChartNoAxesColumn,
  Radio,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const SideBar = () => {
  const [closeBar, setCloseBar] = useState(false);
  const lists = [
    {
      name: "Admin Management",
      icons: <User size={18} />,
      path: "admin",
    },
    {
      name: "Team Hierarchy",
      icons: <UsersRound size={18} />,
      path: "team",
    },
    {
      name: "Leaves Global",
      icons: <Earth size={18} />,
      path: "global",
    },
    {
      name: "Holiday List",
      icons: <ClipboardList size={18} />,
      path: "holidaylist",
    },
    {
      name: "Polls Management",
      icons: <ChartNoAxesColumn size={18} />,
      path: "polls",
    },
    {
      name: "Live Tracker",
      icons: <Radio size={18} />,
      path: "live",
    },
  ];

  const handleCloseBar = () => {
    setCloseBar(true);
  };

  return (
    <div>
      <div className="min-w-65 ">
        <header className="py-5 px-3">
          <div className="flex justify-between ">
            <div className="flex gap-3">
              <div>
                <img src="https://zunoy.com/product-logos/hrms.svg" />
              </div>
              <p className="font-bold translate-y-1">HRMS</p>
            </div>
            <div
              className="hover:bg-gray-200 rounded-full px-2 py-2 hover:cursor-pointer"
              onClick={() => handleCloseBar()}
            >
              <Minimize2 size={18} />
            </div>
          </div>
        </header>
        {/* {body} */}
        <div className="px-2">
          <div className="mx-auto w-full  py-3 px-2 rounded-lg ">
            <select className="px-3 focus:outline-none border focus:ring-2 ring-blue-500 border-gray-300 w-full py-3 rounded-md cursor-pointer">
              <option>Admin</option>
              <option>Master</option>
              <option>HR</option>
              <option>Payload</option>
              <option>Recruiter</option>
              <option>HrRecuriter</option>
            </select>
          </div>
        </div>
        {/* {main} */}
        <div className="px-3">
          <nav className=" mt-4">
            {lists.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 pl-3 py-2 mt-1 text-md font-medium shrink-0 ${
                    isActive
                      ? "bg-gray-100 font-semibold rounded-md"
                      : "text-gray-700 hover:bg-gray-100"
                  }`
                }
              >
                {link.icons}
                {link.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
