import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="text-xl font-bold text-blue-600 tracking-tight"
            >
              CoreApp
            </Link>
          </div>
          <div className="flex space-x-6 items-center">
            <Link
              to="/"
              className="text-gray-600 hover:text-blue-600 font-medium text-sm transition"
            >
              Home
            </Link>
            <Link
              to="/dashboard"
              className="text-gray-600 hover:text-blue-600 font-medium text-sm transition"
            >
              Dashboard
            </Link>
            <Link to="/login">
              <button className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer">
                Login
              </button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
