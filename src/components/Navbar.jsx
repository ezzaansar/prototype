import React from "react";
import { FaUserCircle } from "react-icons/fa";

export default function Navbar({ role, onLogout }) {
  return (
    <nav className="flex justify-between items-center bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-6 py-3 shadow-md">
      <h1 className="text-lg font-bold">AI Learning Platform</h1>
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-2">
          <FaUserCircle /> {role === "child" ? "Child Mode" : "Guardian Mode"}
        </span>
        <button
          onClick={onLogout}
          className="px-4 py-1 bg-white text-blue-600 rounded-md shadow hover:bg-gray-100 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
