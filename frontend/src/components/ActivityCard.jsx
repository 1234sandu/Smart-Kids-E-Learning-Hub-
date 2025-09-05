import React, { useState } from "react";
import ActivityModal from "./ActivityModal";

const ActivityCard = ({ activity, index, kidName, scoreLevel }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getDifficultyClass = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "difficulty-easy";
      case "medium":
        return "difficulty-medium";
      case "hard":
        return "difficulty-hard";
      default:
        return "difficulty-easy";
    }
  };

  const getCategoryIcon = (category) => {
    const categoryMap = {
      "Art & Creativity": "🎨",
      "Memory & Cognitive": "🧠",
      "Learning Basics": "📚",
      Mathematics: "🔢",
      "Science & Discovery": "🔬",
      "Language & Reading": "📝",
      "Social Studies": "🗺️",
      "Music & Movement": "🎵",
      "Technology & Logic": "💻",
      "STEM Engineering": "🏗️",
      "Research & Analysis": "🔍",
      "Social & Leadership": "👥",
    };
    return categoryMap[category] || "🎯";
  };

  // Handle both old simple string format and new object format
  const activityData =
    typeof activity === "string"
      ? {
          title: activity,
          category: "General",
          description: `Engaging ${activity.toLowerCase()} activity tailored for ${kidName}`,
          duration: "20-30 minutes",
          difficulty:
            scoreLevel === "Beginner"
              ? "Easy"
              : scoreLevel === "Intermediate"
              ? "Medium"
              : "Hard",
          materials: ["Basic supplies"],
          youtubeSearch:
            activity.toLowerCase().replace(/\s+/g, " ") + " kids tutorial",
          icon: "🎯",
          tags: [activity.toLowerCase().split(" ")[0]],
        }
      : activity;

  return (
    <>
      <div
        className={`activity-card p-6 cursor-pointer slide-in-up glow-effect`}
        style={{ animationDelay: `${index * 0.1}s` }}
        onClick={() => setIsModalOpen(true)}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {activityData.icon || getCategoryIcon(activityData.category)}
            </div>
            <div>
              <h4 className="font-bold text-gray-800 text-lg mb-1">
                {activityData.title}
              </h4>
              <p className="text-sm text-gray-500 font-medium">
                {activityData.category}
              </p>
            </div>
          </div>
          <div className={getDifficultyClass(activityData.difficulty)}>
            {activityData.difficulty}
          </div>
        </div>

        <p className="text-gray-600 mb-4 leading-relaxed">
          {activityData.description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <span>⏱️</span>
              <span>{activityData.duration}</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>📋</span>
              <span>{activityData.materials?.length || 1} items</span>
            </div>
          </div>
          <div className="flex space-x-2">
            {activityData.tags?.slice(0, 2).map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Perfect for {kidName}'s {scoreLevel.toLowerCase()} level
            </span>
            <div className="flex items-center space-x-1 text-blue-600 font-semibold text-sm">
              <span>Click to explore</span>
              <span>→</span>
            </div>
          </div>
        </div>

        {/* Hover effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>

      {/* Activity Modal */}
      <ActivityModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        activity={activityData}
        kidName={kidName}
      />
    </>
  );
};

export default ActivityCard;
