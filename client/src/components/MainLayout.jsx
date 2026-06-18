import React from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const MainLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <header className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 h-16 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center">
          <Link
            to="/"
            className="text-xl font-bold text-blue-600 tracking-tight"
          >
            CampusConnect
          </Link>

          <nav className="flex space-x-4 items-center">
            <Link
              to="/"
              className={`px-3 py-2 rounded-lg text-sm font-medium transition ${location.pathname === "/" ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:text-blue-600"}`}
            >
              Home
            </Link>

            {/* Show Dashboard option only if logged in */}
            {user && (
              <Link
                to="/dashboard"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${location.pathname === "/dashboard" ? "text-blue-600 bg-blue-50" : "text-gray-600 hover:text-blue-600"}`}
              >
                Dashboard
              </Link>
            )}

            {/* Conditional Authentication Buttons */}
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-2.5 py-1.5 rounded-md">
                  👋 {user.name}
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-red-50 text-red-600 hover:bg-red-100 px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-semibold transition shadow-sm"
              >
                Login
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-grow pt-24 pb-12 max-w-7xl w-full mx-auto px-6">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2026 CampusConnect Inc. All rights reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-blue-600 cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-blue-600 cursor-pointer">
              Terms of Service
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
