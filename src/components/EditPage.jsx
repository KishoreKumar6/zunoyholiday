import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const EditPage = () => {
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("");
  const { id } = useParams();
  //   const navigate = useNavigate();

  const token =
    "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjE3Mzg0NTIsImlhdCI6MTc2MTU1ODQ1Mn0.bYV4aaf5iMlBBRRqej51A9DJiM2hkRnno_pve1jg92LBfhp33Yb6hNtmv2_dCvaQCuik5qDbIQ4KO_ZeuTcfug";

  useEffect(() => {
    const handleFetch = async () => {
      try {
        const res = await axios.get(
          `https://dev-api.zunoy.com/api/v1/empower/2/admin/holiday/view?id=${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setInput();
      } catch (error) {
        console.log("Fetching error", error.message);
      }
    };
    handleFetch();
  }, []);

  return (
    <div className="w-[90%] mx-auto mt-10">
      <div className="border border-gray-300 rounded-md w-full px-3 py-3">
        <div>
          <input
            type="text"
            className="border px-3 py-2 rounded-md border-gray-300 w-full"
            placeholder="holiday name"
            onChange={(e) => setInput(e.target.value)}
            value={input}
          />
          <input
            type="date"
            className="border px-3 py-2 mt-5 rounded-md border-gray-300 w-full"
            placeholder="holiday date"
            onChange={(e) => setDate(e.target.value)}
            value={date}
          />
          <div>
            <select
              className="border w-full px-4 border-gray-300 rounded-md focus:outline-none focus:ring-2 mt-5 ring-blue-500 cursor-pointer py-2"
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
              className="border w-full border-gray-300 px-4 rounded-md focus:outline-none mt-5 focus:ring-2 ring-blue-500 cursor-pointer py-2"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value={"Religious"}>Fixed</option>
              <option value={"Festival"}>Optional</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditPage;
