// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState } from "react";
import SideBar from "../Profile/SideBar";
import { Outlet } from "react-router-dom";
import axios from "axios";
import Loader from "../Loader/Loader";
const Profile = () => {
  const [userData, setUserData] = useState();
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };
  useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(
        "http://localhost:1000/api/v1/get-user-information",
        { headers }
      );
      console.log(response.data);
      console.log(response);
      setUserData(response.data.data);
    };
    fetch();
  }, []);
  return (
    <div className="bg-amber-50 px-2 md:px-12 flex flex-col md:flex-row h-screen py-8 gap-4">
      {!Profile && (
        <div className="w-full h-[100%] flex items-center justify-center">
          <Loader />
        </div>
      )}
      {Profile && (
        <>
          <div className="w-full md:w-1/6">
            <SideBar data={userData} />
          </div>
          <div className="w-full md:w-5/6">
            <Outlet />
          </div>
        </>
      )}
    </div>
  );
};

export default Profile;
