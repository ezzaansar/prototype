import React, { useState } from "react";
import { FaTrophy, FaGamepad } from "react-icons/fa";

export default function ChildInterface({ scores, setScores }) {
  const [xp, setXp] = useState(50);
  const [level, setLevel] = useState(1);
  const [badges, setBadges] = useState(["Curious Cat"]);
  const [questDone, setQuestDone] = useState(false);
  const [aiReply, setAiReply] = useState("");
  const [guessInput, setGuessInput] = useState("");

  const completeQuest = () => {
    if (!questDone) {
      setXp(xp + 20);
      setBadges([...badges, "Quest Hero"]);
      setQuestDone(true);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Hero Card */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-6 rounded-2xl shadow-lg flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Welcome, Explorer 🚀</h2>
          <p className="mt-2">
            Level {level} | XP {xp}
          </p>
          <div className="mt-2 w-48 h-3 bg-white/30 rounded-full">
            <div
              className="h-3 bg-yellow-300 rounded-full"
              style={{ width: `${Math.min(100, (xp / 100) * 100)}%` }}
            />
          </div>
        </div>
        <FaTrophy size={50} className="text-yellow-300" />
      </div>

      {/* Daily Quest */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold text-lg">Daily Quest 🎯</h3>
        {!questDone ? (
          <div className="mt-3">
            <p className="text-gray-700">
              📝 Task: Tell Robo your <b>favorite animal</b>.
            </p>
            <button
              onClick={completeQuest}
              className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              Complete Quest
            </button>
          </div>
        ) : (
          <p className="text-green-600 mt-3 font-medium">
            ✅ Quest Completed! You earned +20 XP.
          </p>
        )}
      </div>

      {/* Family Challenge */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold text-lg">Family Challenge 🏆</h3>
        <p className="text-sm text-gray-600 mb-2">
          Question: What does AI stand for?
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setScores({ ...scores, child: scores.child + 1 })}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Artificial Intelligence ✅
          </button>
          <button className="px-4 py-2 bg-gray-200 rounded-lg">Animal Island ❌</button>
        </div>
        <p className="mt-3 text-sm text-gray-700">Your Score: {scores.child}</p>
      </div>

      {/* 🎮 Games Section */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          Games to Learn AI <FaGamepad className="text-blue-500" />
        </h3>
        <p className="text-sm text-gray-600 mt-1">
          Play games to understand how AI thinks and learns!
        </p>

        {/* Game 1: Guessing Game */}
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-bold">🤖 AI Guessing Game</h4>
          <p className="text-sm text-gray-600">Describe something and Robo will guess!</p>
          <input
            type="text"
            placeholder="Describe (e.g., furry, small, whiskers)"
            className="w-full p-2 border rounded mt-2"
            value={guessInput}
            onChange={(e) => setGuessInput(e.target.value)}
          />
          <button
            onClick={() => {
              if (guessInput.includes("furry") || guessInput.includes("whiskers")) {
                setAiReply("Robo 🤖 guesses: Is it a 🐱 Cat?");
              } else if (guessInput.includes("wheels")) {
                setAiReply("Robo 🤖 guesses: Is it a 🚗 Car?");
              } else {
                setAiReply("Robo 🤖: Hmm... I’m still learning! 🤔");
              }
              setGuessInput("");
            }}
            className="mt-2 px-3 py-1 bg-blue-500 text-white rounded-lg"
          >
            Ask Robo
          </button>
          {aiReply && <p className="mt-2 text-gray-700">{aiReply}</p>}
        </div>

        {/* Game 2: Emoji Classifier */}
        <div className="mt-4 p-4 bg-green-50 rounded-lg">
          <h4 className="font-bold">😀 Emoji Classifier</h4>
          <p className="text-sm text-gray-600">Guess the emotion Robo is showing!</p>
          <div className="text-3xl mt-2">😢</div>
          <div className="flex gap-2 mt-2">
            <button className="px-3 py-1 bg-gray-200 rounded">Happy</button>
            <button className="px-3 py-1 bg-gray-200 rounded">Sad ✅</button>
            <button className="px-3 py-1 bg-gray-200 rounded">Angry</button>
          </div>
        </div>

        {/* Game 3: Sorting Game */}
        <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
          <h4 className="font-bold">🐶🚗 Sorting Game</h4>
          <p className="text-sm text-gray-600">Pick which ones are animals!</p>
          <div className="flex gap-2 mt-2">
            <button className="px-3 py-1 bg-gray-200 rounded">Dog ✅</button>
            <button className="px-3 py-1 bg-gray-200 rounded">Car ❌</button>
            <button className="px-3 py-1 bg-gray-200 rounded">Cat ✅</button>
            <button className="px-3 py-1 bg-gray-200 rounded">Bike ❌</button>
          </div>
        </div>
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

      {/* Learning Modules */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold text-lg">Learning Modules 📚</h3>
        <div className="grid md:grid-cols-3 gap-4 mt-3">
          <div className="p-4 bg-blue-50 rounded-lg shadow hover:shadow-md">
            <h4 className="font-bold">AI Basics</h4>
            <p className="text-sm text-gray-600 mt-1">What is AI and how does it work?</p>
            <button className="mt-2 px-3 py-1 bg-blue-500 text-white rounded-lg text-sm">
              Start
            </button>
          </div>
          <div className="p-4 bg-green-50 rounded-lg shadow hover:shadow-md">
            <h4 className="font-bold">Prompt Engineering</h4>
            <p className="text-sm text-gray-600 mt-1">Learn how to talk to AI effectively.</p>
            <button className="mt-2 px-3 py-1 bg-green-500 text-white rounded-lg text-sm">
              Start
            </button>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg shadow hover:shadow-md">
            <h4 className="font-bold">Creative Projects</h4>
            <p className="text-sm text-gray-600 mt-1">Make stories, poems, or code with AI.</p>
            <button className="mt-2 px-3 py-1 bg-yellow-500 text-white rounded-lg text-sm">
              Start
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
