import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateProfile = () => {
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("");
  const navigate = useNavigate();

  const token =
    "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjE3Mzg0NTIsImlhdCI6MTc2MTU1ODQ1Mn0.bYV4aaf5iMlBBRRqej51A9DJiM2hkRnno_pve1jg92LBfhp33Yb6hNtmv2_dCvaQCuik5qDbIQ4KO_ZeuTcfug";
  const handleFetch = async () => {
    try {
      const Payload = {
        category: category,
        date: date,
        leaveName: input,
        leaveType: type,
      };
      const res = await axios.post(
        "https://dev-api.zunoy.com/api/v1/empower/2/admin/holiday",
        Payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setCategory(""), setDate(""), setInput("");
      navigate("/holidaylist");
    } catch (error) {
      console.log("Fetching error", error.message);
    }
  };

  const handleCancel = () => {
    setDate("");
    setInput("");
    setCategory("");
    setType("");
  };

  console.log(input, "inp");
  console.log(type, "type");
  console.log(category, "category");
  return (
    <div>
      <div className="w-[90%] mx-auto mt-10">
        <div
          onClick={() => navigate("/holidaylist")}
          className="cursor-pointer"
        >
          Back
        </div>
        <div className="text-2xl font-bold">Add New Holiday</div>

        <div className="border border-gray-300 rounded-md mt-5">
          <div className="grid grid-cols-2 gap-5 px-5 mt-5">
            <div>
              <input
                type="text"
                className="border border-gray-300 px-3 py-2 w-full rounded-md"
                onChange={(e) => setInput(e.target.value)}
                value={input}
                placeholder="Enter holiday name"
              />
            </div>
            <div>
              <input
                type="date"
                className="border w-full rounded px-3 py-2 border-gray-300"
                onChange={(e) => setDate(e.target.value)}
                value={date}
              />
            </div>
          </div>
          <div className="grid grid-cols-2  gap-5 px-5 mt-5 mb-5">
            <div>
              <select
                className="border w-full px-4 border-gray-300 rounded-md focus:outline-none focus:ring-2 ring-blue-500 cursor-pointer py-2"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value={""}>All</option>
                <option value={"National"}>National</option>
                <option value={"Religious"}>Religious</option>
                <option value={"Festival"}>Festival</option>
              </select>
            </div>
            <div>
              <select
                className="border w-full border-gray-300 px-4 rounded-md focus:outline-none focus:ring-2 ring-blue-500 cursor-pointer py-2"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value={"Religious"}>Fixed</option>
                <option value={"Festival"}>Optional</option>
              </select>
            </div>
          </div>
        </div>
        <button
          onClick={() => handleCancel()}
          className="border px-3 mt-5 py-1 rounded-md cursor-pointer mr-3"
        >
          Cancel
        </button>
        <button
          onClick={() => handleFetch()}
          className="border px-3 mt-5 py-1 rounded-md cursor-pointer"
        >
          Create
        </button>
      </div>
    </div>
  );
};

export default CreateProfile;
