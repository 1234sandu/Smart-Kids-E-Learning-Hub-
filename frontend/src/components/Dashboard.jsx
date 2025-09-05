import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import ActivityCard from "./ActivityCard";
import { API_ENDPOINTS } from "../config/api";

const Dashboard = () => {
  const { kidId } = useParams();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, [kidId]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_ENDPOINTS.GET_DASHBOARD(kidId));

      if (response.data.success) {
        setDashboardData(response.data.dashboard);
      }
    } catch (err) {
      setError(err.response?.data?.error || "Error loading dashboard data");
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score < 40) return "bg-yellow-500";
    if (score < 70) return "bg-blue-500";
    return "bg-green-500";
  };

  const getScoreIcon = (score) => {
    if (score < 40) return "🌱";
    if (score < 70) return "🌿";
    return "🌳";
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="card p-12 text-center glassmorphism">
          <div className="floating-animation mb-6">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mb-6"></div>
          </div>
          <h3 className="text-2xl font-semibold gradient-text mb-2">
            Preparing Your Dashboard
          </h3>
          <p className="text-gray-600 text-lg">
            Our AI is analyzing learning data and preparing personalized
            recommendations...
          </p>
          <div className="mt-6 flex justify-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
            <div
              className="w-3 h-3 bg-indigo-500 rounded-full animate-bounce"
              style={{ animationDelay: "0.1s" }}
            ></div>
            <div
              className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="card p-12 text-center">
          <div className="text-red-500 text-8xl mb-6 bounce-gentle">❌</div>
          <h2 className="text-3xl font-bold gradient-text mb-4">
            Oops! Something went wrong
          </h2>
          <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
            {error}
          </p>
          <div className="space-x-6">
            <button onClick={fetchDashboardData} className="btn-primary">
              🔄 Try Again
            </button>
            <button
              onClick={() => navigate("/register")}
              className="btn-secondary"
            >
              👶 Register New Child
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!dashboardData) return null;

  const { profile, aiAnalysis, registeredAt } = dashboardData;

  return (
    <div className="max-w-4xl mx-auto space-y-6 px-4">
      {/* Simple Clean Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          👋 Hi {profile.name}!
        </h1>
        <p className="text-gray-600 mb-4">Ready for some fun learning?</p>

        {/* Quick Stats Bar */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">
                {aiAnalysis.score}
              </div>
              <div className="text-sm text-gray-500">Learning Score</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">
                {aiAnalysis.scoreCategory.level}
              </div>
              <div className="text-sm text-gray-500">Level</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">
                {aiAnalysis.activities.length}
              </div>
              <div className="text-sm text-gray-500">Activities</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Activities Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          🎯 Your Learning Activities
        </h2>
        <p className="text-gray-600 text-center mb-6">
          Click on any activity to start learning!
        </p>

        {/* Activities Grid - Mobile Friendly */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aiAnalysis.activities.map((activity, index) => (
            <ActivityCard
              key={index}
              activity={activity}
              index={index}
              kidName={profile.name}
              scoreLevel={aiAnalysis.scoreCategory.level}
            />
          ))}
        </div>
      </div>

      {/* Profile Summary - Collapsible on Mobile */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            📋 Profile Summary
          </h3>
          <button
            className="md:hidden text-gray-500"
            onClick={() => setShowProfile(!showProfile)}
          >
            {showProfile ? "▼" : "▶️"}
          </button>
        </div>

        <div className={`${showProfile ? "block" : "hidden"} md:block`}>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">
                Age:{" "}
                <span className="font-medium text-gray-800">
                  {profile.age} years
                </span>
              </p>
              <p className="text-gray-500">
                Parent:{" "}
                <span className="font-medium text-gray-800">
                  {profile.parent.name}
                </span>
              </p>
            </div>
            <div>
              {profile.interests.length > 0 && (
                <div>
                  <p className="text-gray-500 mb-2">Interests:</p>
                  <div className="flex flex-wrap gap-1">
                    {profile.interests.slice(0, 3).map((interest, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                      >
                        {interest}
                      </span>
                    ))}
                    {profile.interests.length > 3 && (
                      <span className="text-gray-400 text-xs">
                        +{profile.interests.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Simple Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <button
          onClick={fetchDashboardData}
          className="btn-primary flex-1 py-3 text-lg"
        >
          🔄 Refresh Activities
        </button>
        <button
          onClick={() => navigate("/register")}
          className="btn-secondary flex-1 py-3 text-lg"
        >
          ➕ Add Another Child
        </button>
      </div>

      {/* Simple Footer */}
      <div className="text-center py-6">
        <p className="text-gray-500">Great job learning, {profile.name}! 🌟</p>
      </div>
    </div>
  );
};

export default Dashboard;
