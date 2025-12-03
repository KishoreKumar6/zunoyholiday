import React from "react";
import SideBar from "./SideBar";
import HolidayList from "./HolidayList";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div>
      <div className="flex">
        {/* {sidebar} */}
        <div className="w-70 border-r border-gray-300 h-screen">
          <SideBar />
        </div>

        {/* {body} */}

        <main className="w-full h-screen">
          {/* <HolidayList /> */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
