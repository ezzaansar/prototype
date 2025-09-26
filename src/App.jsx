import React, { useState } from "react";
import Landing from "./components/Landing";
import ChildInterface from "./components/ChildInterface";
import GuardianDashboard from "./components/GuardianDashboard";
import Navbar from "./components/Navbar";

export default function App() {
  const [role, setRole] = useState(null);
  const [scores, setScores] = useState({ child: 0, guardian: 0 });

  const handleLogout = () => setRole(null);

  return (
    <div className="min-h-screen bg-gray-50">
      {role && <Navbar role={role} onLogout={handleLogout} />}
      {!role && <Landing setRole={setRole} />}
      {role === "child" && (
        <ChildInterface scores={scores} setScores={setScores} setRole={setRole} />
      )}
      {role === "guardian" && (
        <GuardianDashboard
          scores={scores}
          setScores={setScores}
          setRole={setRole}
        />
      )}
    </div>
  );
}
