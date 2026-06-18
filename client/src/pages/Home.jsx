import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center text-center py-16 md:py-24 max-w-3xl mx-auto">
      <span className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-6 shadow-2xs">
        Academic Session 2026-27
      </span>

      <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
        Welcome to   
        <span className="ml-4 text-blue-600 bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
           CampusConnect
        </span>
      </h1>

      <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-2xl">
        Your central gateway to university life. Log in with your student credentials to access your personalized academic dashboard, track your course metrics, and stay updated with official campus announcements.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center px-4">
        <Button
          onClick={() => navigate("/login")}
          variant="primary"
          className="px-8 py-3.5 text-base shadow-md"
        >
          Student Login
        </Button>
        <Button
          onClick={() => navigate("/register")}
          variant="secondary"
          className="px-8 py-3.5 text-base border border-gray-200"
        >
          New Student Registration
        </Button>
      </div>

      <div className="mt-20 grid grid-cols-3 gap-8 border-t border-gray-200 pt-8 w-full text-left">
        <div>
          <h4 className="font-bold text-gray-900 text-lg">Instant</h4>
          <p className="text-xs text-gray-500">Offical Notice Delivery</p>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 text-lg">Secure</h4>
          <p className="text-xs text-gray-500">Student Record Isolation</p>
        </div>
        <div>
          <h4 className="font-bold text-gray-900 text-lg">Unified</h4>
          <p className="text-xs text-gray-500">Academic Infrastructure</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
