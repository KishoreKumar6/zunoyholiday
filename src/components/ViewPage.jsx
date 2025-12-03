import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const ViewPage = () => {
  const [data, setData] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  const token =
    "eyJhbGciOiJIUzUxMiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjM2MywicGx0Ijoid2ViIiwicmxlIjoxLCJzaWQiOiIiLCJleHAiOjE3NjE3Mzg0NTIsImlhdCI6MTc2MTU1ODQ1Mn0.bYV4aaf5iMlBBRRqej51A9DJiM2hkRnno_pve1jg92LBfhp33Yb6hNtmv2_dCvaQCuik5qDbIQ4KO_ZeuTcfug";

  console.log(data, "data");

  useEffect(() => {
    console.log("fetch");
    const handleFetch = async () => {
      try {
        const res = await axios.get(
          `https://dev-api.zunoy.com/api/v1/empower/2/admin/holiday/view?id=${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(res.data || []);
      } catch (error) {
        console.log("Fetching error", error.message);
      }
    };
    handleFetch();
  }, []);

  return (
    <div>
      <div className="flex justify-between max-w-[90%] mt-10 mx-auto">
        <div onClick={() => navigate("/holidaylist")} className="cursor-pointer">Back</div>
        <div>
          <button className="bg-blue-600 px-3 py-1 rounded-md text-white ">
            Action
          </button>
        </div>
      </div>
      <div className="border border-gray-300 rounded-md py-3 px-4 w-[90%] gap-30 mx-auto">
        <div className="grid grid-cols-2 border-b border-gray-300 py-5">
          <div>Holiday Name</div>
          <div>{data.name}</div>
        </div>
        <div className="grid grid-cols-2 border-b border-gray-300 py-5">
          <div>Date</div>
          <div>{data.date}</div>
        </div>
        <div className="grid grid-cols-2 border-b border-gray-300 py-5">
          <div>Day</div>
          <div>{data.day}</div>
        </div>
        <div className="grid grid-cols-2 border-b border-gray-300 py-5">
          <div>Category</div>
          <div>{data.category}</div>
        </div>
        <div className="grid grid-cols-2 border-b border-gray-300 py-5">
          <div>Holiday Type</div>
          <div>{data.type}</div>
        </div>
        <div className="grid grid-cols-2 border-b border-gray-300 py-5">
          <div>Created On</div>
          <div>{data.createdOn}</div>
        </div>
        <div className="grid grid-cols-2 border-gray-300 py-5">
          <div>Status</div>
          <div
            className={`border w-fit px-3 rounded-xl ${
              data.publish
                ? "bg-green-100 text-green-800 border-green-300"
                : "bg-red-100 text-red-800 border-red-300"
            }`}
          >
            {data.publish ? "Publish" : "UnPublished"}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPage;
