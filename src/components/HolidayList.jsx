import axios from "axios";
import React, { useEffect, useState } from "react";
import { EllipsisVertical } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HolidayList = () => {
  const [data, setData] = useState("");
  const [activeId, setActiveId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  const token =
    "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjE3Mzg0NTIsImlhdCI6MTc2MTU1ODQ1Mn0.bYV4aaf5iMlBBRRqej51A9DJiM2hkRnno_pve1jg92LBfhp33Yb6hNtmv2_dCvaQCuik5qDbIQ4KO_ZeuTcfug";

  const handleFetch = async () => {
    try {
      const res = await axios.get(
        `https://dev-api.zunoy.com/api/v1/empower/2/admin/holiday?page=1&size=10&category=${category}&name=${searchTerm}&sortOrder=${sortOrder}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setData(res.data || []);
    } catch (error) {
      console.log("Fetching error", error.message);
    }
  };

  useEffect(() => {
    handleFetch();
  }, [searchTerm, sortOrder, category]);

  const handleAction = (id) => {
    setActiveId((prevId) => (prevId === id ? null : id));
  };

  const handlePublish = async (id, publishState) => {
    console.log(publishState);
    try {
      const response = await axios.put(
        `https://dev-api.zunoy.com/api/v1/empower/2/admin/holiday/publish/toggle`,
        {
          id: id,
          toggle: !publishState,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setActiveId(null);
      await handleFetch();
    } catch (error) {
      console.error("Error toggling publish:", error);
    }
  };

  console.log(data, "data");
  console.log(activeId, "activeid");
  console.log(sortOrder, "sort");
  return (
    <div className="h-screen  w-[90%] mx-auto mt-10">
      <div className="flex justify-between">
        <p className="text-3xl font-bold">Holiday List 2025</p>
        <button
          className="bg-blue-700 cursor-pointer text-white px-3 rounded-md"
          onClick={() => navigate("/holidaylist/create")}
        >
          Add New Holiday
        </button>
      </div>
      {/* {list all} */}
      <div className="border border-gray-300 mt-7 px-4 rounded-md py-3">
        <div className="flex w-full gap-3">
          <input
            className="border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 ring-blue-500 rounded-md w-full"
            placeholder="Search Holiday Name"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border border-gray-300 w-1/2 rounded-md focus:outline-none focus:ring-2 ring-blue-500 cursor-pointer"
          >
            <option value={"asc"}>Last Updated (Newest First)</option>
            <option value={"desc"}>Last Updated (Oldest First)</option>
          </select>
          <select
            className="border w-1/2 border-gray-300 rounded-md focus:outline-none focus:ring-2 ring-blue-500 cursor-pointer"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value={""}>All</option>
            <option value={"National"}>National</option>
            <option value={"Religious"}>Religious</option>
            <option value={"Festival"}>Festival</option>
          </select>
        </div>
        {/* {lists} */}
        <div className="mt-5">
          <table>
            <thead className="bg-gray-100 shrink-0 text-sm">
              <th className="w-40 py-3">Holiday Name</th>
              <th className="w-40 py-3">Date</th>
              <th className="w-40">Day</th>
              <th className="w-40">Category</th>
              <th className="w-40">Type</th>
              <th className="w-40">Status</th>
              <th className="w-40">Action</th>
            </thead>
            <tbody>
              {data?.data?.map((dat, i) => (
                <tr
                  key={i}
                  className="border-b hover:bg-gray-50 hover:cursor-pointer border-gray-300 text-sm"
                  onClick={() => {
                    console.log("view trigge");
                    navigate(`/view/${dat.id}`);
                  }}
                >
                  <td className="py-4 text-center w-40 ">{dat.name}</td>
                  <td className="text-center w-40">{dat.date}</td>
                  <td className="text-center w-40">{dat.day}</td>
                  <td className="text-center w-40">{dat.category}</td>
                  <td className="text-center w-40">{dat.type}</td>
                  <td className="text-center w-40 px-3">
                    <div
                      className={`border py-1 rounded-xl ${
                        dat.publish
                          ? "bg-green-100 text-green-800 border-green-300"
                          : "bg-red-100 text-red-800 border-red-300"
                      }`}
                    >
                      {dat.publish ? "publish" : "unpublish"}
                    </div>
                  </td>
                  <td className="relative">
                    <div
                      className="hover:bg-gray-300 relative w-fit py-1 cursor-pointer mx-auto rounded-full px-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAction(dat.id);
                      }}
                    >
                      <EllipsisVertical
                        size={18}
                        className="text-gray-500 cursor-pointer"
                      />
                    </div>
                    <div className="z-50 absolute right-2">
                      {activeId === dat.id && (
                        <div className="h-40 border text-left px-2 py-2 rounded bg-white border-gray-200 w-30">
                          <div className="hover:bg-gray-100 py-1 px-1 cursor-pointer">
                            View
                          </div>
                          <div
                            className="hover:bg-gray-100 py-1  px-1 cursor-pointer mt-2"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/update/${dat.id}`);
                            }}
                          >
                            Edit
                          </div>
                          <div className="hover:bg-gray-100 mt-2 py-1 px-1 cursor-pointer">
                            Delete
                          </div>

                          <div
                            className="hover:bg-gray-100 mt-2 py-1 px-1 cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePublish(dat.id, dat.publish);
                            }}
                          >
                            {dat.publish ? "Unpublish" : "Publish"}
                          </div>
                        </div>
                      )}
                    </div>
                  </td>{" "}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HolidayList;
