import React, { useContext, useState } from "react";
import { RxCross1 } from "react-icons/rx";
import { FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";


const nav = [
  { id: 1, name: "Home", route: '/' },
  { id: 2, name: "About", route: '/about' },
  { id: 3, name: "Services", route: '/service' },
  { id: 4, name: "Contact", route: '/contact' },
];

const Navbar = () => {
  const [icon, setIcon] = useState(false);
 

  return (
    <div className="bg-[#00B29C] px-6 fixed z-20 w-full top-0 ">
      <div className="flex justify-between items-center h-16">
        <img src="/logo.jpg" alt="logo" className="h-12 cursor-pointer" />

        {/* DESKTOP MENU */}
        <ul className="hidden lg:flex text-white gap-6">
          {nav.map((item) => (

            <li
              key={item.id}
              className="relative font-semibold cursor-pointer hover:text-[#002B5B]
              after:content-[''] after:absolute after:left-0 after:-bottom-1
              after:w-full after:h-0.5 after:bg-[#002B5B]
              after:scale-x-0 hover:after:scale-x-100
              after:transition-transform after:duration-300"
            >
              <Link to={item.route}>{item.name}</Link>
            </li>
          ))}
        </ul>

        {/* DESKTOP BUTTONS */}
        <div className="hidden lg:flex gap-4 text-white">
          <Link to='/login'>
            <button className="border px-4 py-1 rounded hover:bg-[#002B5B] ">Login</button>
          </Link>
          <Link to='/signup'>
            <button className="border px-4 py-1 rounded hover:bg-[#002B5B]">Sign Up</button>
          </Link>
        </div>

        {/* MOBILE ICON */}
        <div className="lg:hidden text-white text-2xl">
          {icon ? 
            <RxCross1 onClick={() => setIcon(false)} />
           : 
            <FaBars onClick={() => setIcon(true)} />
          }
        </div>
      </div>


       

     {/** MOBILE SIDEBAR **/}
<div
  className={`fixed top-0 right-0 w-3/4 sm:w-1/2 h-screen bg-white    backdrop-blur-md px-6 py-3
    transform transition-transform duration-300 ease-in-out z-50 rounded-b-xl
    ${icon ? "translate-x-0" : "translate-x-full"} lg:hidden`}
>
 <RxCross1 onClick={() => setIcon(false)}  className="absolute top-4 right-4 text-black text-2xl cursor-pointer"/>
  {/* Links */}
  <ul className=" space-y-8 text-black font-semibold text-lg">
    {nav.map((item) => (
      <li key={item.id}>
        <Link
          to={item.route}
          onClick={() => setIcon(false)} 
        >
          {item.name}
        </Link>
      </li>
    ))}
  </ul>

  {/* Buttons */}
  <div className="flex flex-col gap-4 mt-8">
    <Link to="/login" onClick={() => setIcon(false)}>
      <button className=" py-2 rounded w-32 text-left text-black  font-semibold text-lg">Login</button>
    </Link>
    <Link to="/signup" onClick={() => setIcon(false)}>
      <button className=" py-2 rounded w-32 text-left text-black font-semibold text-lg">Sign Up</button>
    </Link>
  </div>
</div>


{/* Overlay */}
{icon && (
  <div
    className="fixed inset-0 bg-black/30 z-40"
    onClick={() => setIcon(false)} // click outside to close
  />
)}
      
    </div>
    
  );
};

export default Navbar;
