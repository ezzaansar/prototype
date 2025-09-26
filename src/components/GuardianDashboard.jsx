import React from "react";
import { FaShieldAlt, FaChartBar } from "react-icons/fa";

export default function GuardianDashboard({ scores, setScores }) {
  return (
    <div className="p-6 space-y-6">
      {/* Overview Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-bold text-lg">Child XP</h3>
          <p className="text-blue-600 text-2xl font-extrabold mt-2">
            {scores.child * 10} XP
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-bold text-lg">Quests Completed</h3>
          <p className="text-green-600 text-2xl font-extrabold mt-2">1 Today</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-bold text-lg">Safe Mode</h3>
          <p className="text-amber-600 text-2xl font-extrabold mt-2">ON</p>
        </div>
      </div>

      {/* Family Challenge */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold text-lg">Family Challenge 🏆</h3>
        <p className="text-sm text-gray-600 mb-2">
          Question: What does AI stand for?
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setScores({ ...scores, guardian: scores.guardian + 1 })}
            className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600"
          >
            Artificial Intelligence ✅
          </button>
          <button className="px-4 py-2 bg-gray-200 rounded-lg">Auto Internet ❌</button>
        </div>
        <p className="mt-3 text-sm text-gray-700">
          Guardian Score: {scores.guardian}
        </p>
      </div>

      {/* Leaderboard */}
      <div className="bg-slate-100 p-4 rounded-xl shadow text-center">
        <h4 className="font-bold">Leaderboard 🥇</h4>
        <p className="mt-2">Child: {scores.child} points</p>
        <p>Guardian: {scores.guardian} points</p>
        <p className="mt-2 font-semibold">
          {scores.child > scores.guardian
            ? "Child is winning 🎉"
            : scores.child < scores.guardian
            ? "Guardian is winning 🛡️"
            : "It’s a tie 🤝"}
        </p>
      </div>

      {/* Activity Log */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold flex items-center gap-2">
          Activity Log <FaShieldAlt className="text-amber-500" />
        </h3>
        <ul className="mt-3 space-y-2 text-sm">
          <li className="p-2 bg-gray-100 rounded">✅ Child completed Daily Quest</li>
          <li className="p-2 bg-gray-100 rounded">📚 Child unlocked Lesson 1</li>
          <li className="p-2 bg-gray-100 rounded">🏆 Guardian joined Family Challenge</li>
        </ul>
      </div>

      {/* Reports Placeholder */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold flex items-center gap-2">
          Reports <FaChartBar className="text-blue-500" />
        </h3>
        <p className="text-gray-600 mt-2">
          📊 Future placeholder: progress graphs, time spent, and learning trends.
        </p>
      </div>

      {/* Reports */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold text-lg">Reports 📊</h3>
        <p className="text-gray-600 mt-2">
          Example Graph: Child spent <b>30 mins</b> learning today.
        </p>
        <div className="mt-4 w-full h-24 bg-gradient-to-r from-green-400 to-blue-400 rounded-lg shadow-inner"></div>
      </div>
    </div>
  );
}
