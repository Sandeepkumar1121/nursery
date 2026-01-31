// eslint-disable-next-line no-unused-vars
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoReorderThreeSharp } from "react-icons/io5";
import { useSelector } from "react-redux";

const Navbar = () => {
  const links = [
    {
      title: "Home",
      link: "/",
    },
    {
      title: "About Us",
      link: "/about-us",
    },
    {
      title: "All Products",
      link: "/all-products",
    },
    {
      title: "Cart",
      link: "/cart",
    },
    {
      title: "Profile",
      link: "/profile",
    },
  ];
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  if (isLoggedIn === false) {
    links.splice(3, 2);
  }
  const [MobileNav, setMobileNav] = useState("hidden");

  return (
    <>
      <nav className="z-50 relative flex bg-customBeige text-white px-8 py-4 items-center justify-between">
        <Link to="/" className="flex items-center">
          <img className="h-10 me-4 " src="/logo_transparent.png" alt="logo" />
          <h1 className="text-4xl font-semibold text-green-600 font-serif">
            Guna Farms
          </h1>
        </Link>
        <div className="nav-links-nursery items-center block md:flex gap-4">
          <div className="hidden md:flex gap-4">
            {links.map((item, i) => (
              <div className="flex items-center" key={i}>
                {item.title === "Profile" ? (
                  <Link
                    to={item.link}
                    className="px-4 py-1 border border-2 border-green-600 rounded hover:bg-white hover:text-zinc-800 text-stone-950 transition-all duration-300"
                    key={i}
                  >
                    {item.title}
                  </Link>
                ) : (
                  <Link
                    to={item.link}
                    className="hover:text-blue-500 text-stone-950 font-semibold transition-all duration-300"
                    key={i}
                  >
                    {item.title}
                  </Link>
                )}
              </div>
            ))}
          </div>
          {isLoggedIn === false && (
            <>
              <div className="hidden md:flex gap-4">
                <Link
                  to="/LogIn"
                  className="px-4 py-1 border border-2 border-green-600 rounded hover:bg-white hover:text-zinc-800 text-stone-950 transition-all duration-300"
                >
                  LogIn
                </Link>
                <Link
                  to="/SignUp"
                  className="px-4 py-1 bg-green-600 rounded hover:bg-green-700 hover:text-white transition-all duration-300"
                >
                  SignUp
                </Link>
              </div>
            </>
          )}
          <button
            className="text-white text-3xl hover:text-zinc-400 block md:hidden"
            onClick={() =>
              MobileNav === "hidden"
                ? setMobileNav("block")
                : setMobileNav("hidden")
            }
          >
            <IoReorderThreeSharp />
          </button>
        </div>
      </nav>
      <div
        className={`${MobileNav} bg-orange-100 h-screen absolute top-0 left-0 w-full flex flex-col items-center justify-center`}
      >
        {links.map((item, i) => (
          <Link
            to={item.link}
            className="hover:text-blue-500 mb-8 text-2xl text-stone-950 font-semibold transition-all duration-300"
            key={i}
            onClick={() =>
              MobileNav === "hidden"
                ? setMobileNav("block")
                : setMobileNav("hidden")
            }
          >
            {item.title}
          </Link>
        ))}
        {isLoggedIn === false && (
          <>
            <Link
              to="/LogIn"
              className="mb-8 px-8 py-2 border border-blue-500 rounded hover:bg-white text-stone-950 hover:text-zinc-800 transition-all duration-300 text-2xl font-semibold"
            >
              LogIn
            </Link>
            <Link
              to="/SignUp"
              className="mb-8 px-7 py-2 bg-blue-500 rounded hover:bg-white hover:text-zinc-800 transition-all duration-300 text-2xl font-semibold"
            >
              SignUp
            </Link>
          </>
        )}
      </div>
    </>
  );
};

export default Navbar;
