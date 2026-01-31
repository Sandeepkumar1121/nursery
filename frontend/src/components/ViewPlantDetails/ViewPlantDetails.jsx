import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Loader from "../Loader/Loader";
import { IoIosCall } from "react-icons/io";
import { FaHeart } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";
const ViewPlantDetails = () => {
  const [Data, setData] = useState(null);
  const [loading, setLoading] = useState(true); // Add a loading state
  const { id } = useParams();
  const isLoggedIn = useSelector((state)=> state.auth.isLoggedIn);
  const role = useSelector((state)=> state.auth.role);
  console.log(isLoggedIn);
  console.log(role);
  useEffect(() => {
    const fetch = async () => {
      setLoading(true); // Set loading to true before fetching
      try {
        const response = await axios.get(
          `http://localhost:1000/api/v1/get-plant-by-id/${id}`
        );
        setData(response.data.data);
      } catch (error) {
        console.error("Error fetching plant details:", error);
        // Handle the error, perhaps display an error message
        setData(null); // Ensure data is null in case of error
      } finally {
        setLoading(false); // Set loading to false after fetch, regardless of success/failure
      }
    };
    fetch();
  }, [id]); // Add id to the dependency array

  if (loading) {
    // Use the loading state for the loader
    return (
      <div className="flex col-span-full items-center justify-center my-8">
        <Loader />
      </div>
    );
  }

  if (!Data) {
    // Handle the case where Data is still null after loading (error or no data)
    return <div>Plant details not found or error occurred.</div>; // Or a more user-friendly message
  }

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    plantid: id,
  };
  const handleFavourite = async ()=>{
    const response = await axios.put("http://localhost:1000/api/v1/add-plant-to-fav",{},{headers});
    alert(response.data.message);
  }
  const handleCart = async ()=>{
    const response = await axios.put("http://localhost:1000/api/v1/add-to-cart",{},{headers});
    alert(response.data.message);
  }
  return (
    <>
      {Data && (
        <div className="px-4 py-8 md:px-12 bg-white  flex flex-col lg:flex-row gap-8 ">
      <div className=" w-full lg:w-3/6  ">
        <div className="rounded p-12 flex lg:flex-row flex-col bg-zinc-200 justify-around lg:gap-4">
          {" "}
          <img
            src={Data.url}
            alt={"/"}
            className="h-[30vh] md:h-[50vh] rounded lg:h-[70vh]"
          />{" "}
          {/* Add an alt attribute for accessibility */}
          {isLoggedIn === true && role === "user" && (
            <div className="flex flex-row lg:flex-col items-center justify-between lg:justify-start lg:mt-0 mt-4 w-full gap-1">
              <button className="bg-white rounded lg:rounded-full text-3xl py-2 px-1 lg:p-2 text-red-500 flex items-center justify-center w-1/2 lg:w-auto " onClick={handleFavourite}>
                <FaHeart /><span className="ms-1 block lg:hidden text-xl ">Favourites</span>
              </button>
              <button className="bg-emerald-700 rounded lg:rounded-full  md:mt-0 text-3xl px-1 py-2 lg:p-2  lg:mt-4 text-white flex items-center justify-center w-1/2 lg:w-auto" onClick={handleCart}>
                <FaShoppingCart /><span className="ms-1 block lg:hidden text-xl">Add to cart</span>
              </button>
            </div>
          )}
          {isLoggedIn === true && role === "admin" && (
            <div className="flex flex-row lg:flex-col items-center justify-between lg:justify-start lg:mt-0 mt-4 w-full gap-1">
              <button className="bg-white rounded lg:rounded-full text-3xl py-2 px-1 lg:p-2 text-red-500 flex items-center justify-center w-1/2 lg:w-auto ">
                <FaEdit /><span className="ms-1 block lg:hidden text-xl ">Edit</span>
              </button>
              <button className="text-red-500 rounded lg:rounded-full text-3xl px-1 py-2 lg:p-2 mt-0 lg:mt-4 bg-white flex items-center justify-center w-1/2 lg:w-auto">
                <MdDeleteOutline /><span className="ms-1 block lg:hidden text-xl">Delete Plant</span>
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="p-4 mt-3 w-full lg:w-3/6">
        <h1 className="text-4xl  font-semibold text-green-800">{Data.title}</h1>
        <p className="text-gray-700 mt-4">{Data.desc}</p>
        <p className="text-gray-900 mt-1 flex items-center gap-2">
          <span>
            <IoIosCall />
          </span>{" "}
          +91- {Data.contact}
        </p>
        <p className="text-green-700 font-semibold text-3xl mt-4">
          ₹ {Data.price}
        </p>
        <div className="flex items-center mt-7 gap-5">
          <button className="border border-amber-600 p-3 rounded bg-amber-500 text-xl font-semibold text-white">
            Add To Cart
          </button>
          <button className="border border-green-700 p-3 rounded bg-green-600 text-xl font-semibold text-white">
            Buy Now
          </button>
        </div>
      </div>
    </div>
      )}
    </>

  );
};

export default ViewPlantDetails;
