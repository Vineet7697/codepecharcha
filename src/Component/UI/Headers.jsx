import React from "react";
import { FaUserCircle, FaQrcode, FaSearch } from "react-icons/fa";
import { Button } from "@/components/ui/button"; // agar shadcn use nahi kar rahe ho to normal <button> use karlo

const Header = () => {
  return (
    <nav className="w-full bg-white shadow-md px-6 py-3 flex items-center justify-between">
      {/* Left Section */}
      <div className="flex items-center gap-3">
        <FaUserCircle className="text-3xl text-gray-700 cursor-pointer" />
        <img
          src="/logo.png" // apna logo yahan daal dena
          alt="Logo"
          className="h-10 w-auto"
        />
      </div>

      {/* Center Section */}
      <div className="flex items-center gap-2 bg-gray-100 rounded-full px-4 py-2 w-1/2 max-w-md">
        <FaSearch className="text-gray-500" />
        <input
          type="text"
          placeholder="Search or Scan QR..."
          className="bg-transparent outline-none w-full text-gray-700"
        />
        <FaQrcode className="text-gray-600 cursor-pointer" />
      </div>

      {/* Right Section */}
      <div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition">
          Sign Up
        </button>
      </div>
    </nav>
  );
};

export default Header;