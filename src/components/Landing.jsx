import React from "react";
import { FaChild, FaUserShield } from "react-icons/fa";

export default function Landing({ setRole }) {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-sky-200 to-indigo-100 text-center px-4">
      <h1 className="text-4xl font-extrabold text-slate-800 mb-4">
        Welcome to the AI Learning Platform
      </h1>
      <p className="text-slate-600 max-w-xl mb-10">
        A safe and fun space where children explore AI concepts through
        interactive lessons and games 🎮 — with guardians supervising their
        progress 🛡️.
      </p>

      <div className="flex flex-col md:flex-row gap-6">
        <button
          onClick={() => setRole("child")}
          className="flex flex-col items-center p-6 bg-white shadow-xl rounded-2xl hover:scale-105 hover:bg-sky-50 transition"
        >
          <FaChild size={50} className="text-blue-600 mb-3" />
          <span className="font-bold text-slate-700 text-lg">I’m a Child</span>
          <p className="text-sm text-gray-500 mt-1">Learn & play with AI</p>
        </button>

        <button
          onClick={() => setRole("guardian")}
          className="flex flex-col items-center p-6 bg-white shadow-xl rounded-2xl hover:scale-105 hover:bg-amber-50 transition"
        >
          <FaUserShield size={50} className="text-amber-600 mb-3" />
          <span className="font-bold text-slate-700 text-lg">I’m a Guardian</span>
          <p className="text-sm text-gray-500 mt-1">
            Monitor & guide safely
          </p>
        </button>
      </div>
    </div>
  );
}
