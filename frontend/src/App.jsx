import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import RegisterKid from "./components/RegisterKid";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-12 slide-in-up">
            <div className="floating-animation mb-6">
              <h1 className="text-6xl font-bold gradient-text mb-4">
                🧠 AI Kids Learning Platform
              </h1>
            </div>
            <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed slide-in-up">
              Personalized learning activities powered by advanced AI to unlock
              your child's potential
            </p>
            <div className="flex justify-center mt-6 space-x-4 slide-in-up">
              <div className="px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full text-blue-700 font-semibold text-sm">
                ✨ AI-Powered
              </div>
              <div className="px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full text-green-700 font-semibold text-sm">
                🎯 Personalized
              </div>
              <div className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-purple-700 font-semibold text-sm">
                🚀 Interactive
              </div>
            </div>
          </header>

          <Routes>
            <Route path="/" element={<Navigate to="/register" replace />} />
            <Route path="/register" element={<RegisterKid />} />
            <Route path="/dashboard/:kidId" element={<Dashboard />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
