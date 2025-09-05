import React, { useState, useEffect } from "react";

const ActivityModal = ({ isOpen, onClose, activity, kidName }) => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Real educational YouTube video IDs for each activity
  // Videos sourced from trusted educational channels: PBS Kids, Khan Academy,
  // Art for Kids Hub, Super Simple Songs, National Geographic Kids, SciShow Kids
  const generateVideoIds = (searchTerm) => {
    const educationalVideos = {
      // Rainbow Coloring Activities
      "rainbow coloring kids": [
        "Y_TtEg3jbMQ", // Art for Kids Hub - How to Draw a Rainbow
        "6WB_Fwi8cPo", // Super Simple Songs - Colors of the Rainbow
        "tyZBEcBukok", // PBS Kids - Rainbow Color Song
      ],

      // Animal Sounds Activities
      "animal sounds kids": [
        "kGYs5UFsgAY", // Super Simple Songs - Old MacDonald Had a Farm
        "5GDAVFDE1hQ", // Dave and Ava - Animal Sounds Song
        "hFBDbDNLvKU", // Baby Einstein - Animal Sounds
      ],

      // Shape Recognition Activities
      "shapes kids": [
        "TJhfi7RWaQs", // Super Simple Songs - The Shape Song
        "7jWfWOQCO0I", // Sesame Street - Elmo's Shape Hunt
        "YJS7ocXOm1Y", // PBS Kids - Shapes All Around
      ],

      // Finger Painting Activities
      "finger painting kids": [
        "xS7VQKAVB3I", // Art for Kids Hub - Finger Painting Tutorial
        "KE7Sny6GKZw", // PBS Kids - Finger Painting Fun
        "K4EWKtRdMr0", // Easy Art for Kids - Finger Painting Techniques
      ],

      // Math Story Problems
      "math story kids": [
        "ZhQx7SJHl6g", // Khan Academy Kids - Math Story Problems
        "7s8O8f_lwW8", // PBS Kids - Math Stories
        "L9PZJk0mafE", // Numberblocks - Math Stories
      ],

      // Science Experiments
      "science experiments kids": [
        "QJWBwJECp2o", // SciShow Kids - Kitchen Science
        "z2MoHmQYMKI", // National Geographic Kids - Easy Experiments
        "tHNPWLKBWao", // Steve Spangler Science - Kitchen Chemistry
      ],

      // Creative Writing
      "creative writing kids": [
        "R9_HUqyb4WQ", // PBS Kids - Story Writing
        "sH5mQASI1zk", // Reading Rockets - Creative Writing
        "BZ0V6_x9rGE", // Storyline Online - Writing Stories
      ],

      // Geography Games
      "geography kids": [
        "K6DSMZ8b3LE", // National Geographic Kids - World Geography
        "l25DEqE5dks", // Crash Course Kids - Geography
        "hTT7ZKFHnKE", // PBS Kids - World Explorer
      ],

      // Music and Rhythm
      "rhythm music kids": [
        "l4WNrvVjiTw", // Super Simple Songs - Rhythm and Beat
        "0OX65kjMYKA", // PBS Kids - Music and Movement
        "ZzGMV-qON0Y", // Sesame Street - Rhythm Patterns
      ],

      // Programming/Coding
      "scratch programming kids": [
        "jXUZaf5D12A", // Code.org - Intro to Programming
        "YqJH4nf3hpM", // ScratchEd - Scratch for Beginners
        "HtSuA80QTyo", // MIT - Scratch Programming Tutorial
      ],

      // STEM Engineering
      "engineering kids": [
        "WXiJJkQ8OQc", // SciShow Kids - Engineering for Kids
        "rKXWjTz0jf4", // NASA Kids - Engineering Challenges
        "x0fFpsKGqnI", // PBS Kids - Design Squad
      ],

      // Research Skills
      "research kids": [
        "dPPa1L1hs-g", // Common Sense Education - Research Skills
        "8WV_CdQhl-0", // PBS Kids - Finding Information
        "u9qr8onGYcE", // Brain Pump Videos - Research for Kids
      ],

      // Advanced Art
      "drawing kids": [
        "N1HZZKxHGSs", // Art for Kids Hub - Drawing Lessons
        "7r6lol_bG5s", // Draw Kids Draw - Art Techniques
        "QKpSc7W9jdQ", // PBS Kids - Art Lessons
      ],

      // Leadership and Teamwork
      "teamwork kids": [
        "zIZ0AgHKGjY", // PBS Kids - Working Together
        "2x8wPh6JUIw", // Sesame Street - Teamwork
        "0XubAODr6YM", // Common Sense Media - Leadership Skills
      ],

      // Additional mappings for activity variations
      "coloring kids": [
        "Y_TtEg3jbMQ", // Art for Kids Hub - How to Draw a Rainbow
        "xS7VQKAVB3I", // Art for Kids Hub - Finger Painting Tutorial
        "N1HZZKxHGSs", // Art for Kids Hub - Drawing Lessons
      ],
      "math kids": [
        "ZhQx7SJHl6g", // Khan Academy Kids - Math Story Problems
        "L9PZJk0mafE", // Numberblocks - Math Stories
        "7s8O8f_lwW8", // PBS Kids - Math Stories
      ],
      "art kids": [
        "Y_TtEg3jbMQ", // Art for Kids Hub - How to Draw a Rainbow
        "xS7VQKAVB3I", // Art for Kids Hub - Finger Painting Tutorial
        "QKpSc7W9jdQ", // PBS Kids - Art Lessons
      ],
      "music kids": [
        "l4WNrvVjiTw", // Super Simple Songs - Rhythm and Beat
        "0OX65kjMYKA", // PBS Kids - Music and Movement
        "6WB_Fwi8cPo", // Super Simple Songs - Colors of the Rainbow
      ],
      "coding kids": [
        "jXUZaf5D12A", // Code.org - Intro to Programming
        "YqJH4nf3hpM", // ScratchEd - Scratch for Beginners
        "HtSuA80QTyo", // MIT - Scratch Programming Tutorial
      ],
      "leadership kids": [
        "zIZ0AgHKGjY", // PBS Kids - Working Together
        "2x8wPh6JUIw", // Sesame Street - Teamwork
        "0XubAODr6YM", // Common Sense Media - Leadership Skills
      ],
    };

    // Return real educational video IDs matching the activity
    return (
      educationalVideos[searchTerm.toLowerCase()] || [
        "Y_TtEg3jbMQ", // Art for Kids Hub - How to Draw a Rainbow (default fallback)
        "kGYs5UFsgAY", // Super Simple Songs - Old MacDonald Had a Farm
        "TJhfi7RWaQs", // Super Simple Songs - The Shape Song
      ]
    );
  };

  const videoIds = generateVideoIds(activity.youtubeSearch || activity.title);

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

  const nextVideo = () => {
    setCurrentVideoIndex((prev) => (prev + 1) % videoIds.length);
    setIsVideoLoaded(false);
  };

  const prevVideo = () => {
    setCurrentVideoIndex(
      (prev) => (prev - 1 + videoIds.length) % videoIds.length
    );
    setIsVideoLoaded(false);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setCurrentVideoIndex(0);
      setIsVideoLoaded(false);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto slide-in-up">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-3xl">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-3xl">
                {activity.icon}
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-1">{activity.title}</h2>
                <p className="text-blue-100 text-lg">{activity.category}</p>
                <div className="mt-2">
                  <span className={getDifficultyClass(activity.difficulty)}>
                    {activity.difficulty}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all duration-200"
            >
              <span className="text-2xl">×</span>
            </button>
          </div>
        </div>

        <div className="p-6">
          {/* Activity Description */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              Perfect for {kidName}! 🎯
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              {activity.description}
            </p>
          </div>

          {/* Activity Details */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                  <span className="mr-2">⏱️</span>
                  Duration
                </h4>
                <p className="text-gray-600">{activity.duration}</p>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                  <span className="mr-2">🏷️</span>
                  Tags
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activity.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                <span className="mr-2">📋</span>
                Materials Needed
              </h4>
              <ul className="space-y-1">
                {activity.materials?.map((material, index) => (
                  <li key={index} className="text-gray-600 flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                    {material}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* YouTube Video Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center">
                <span className="mr-2">📺</span>
                Educational Videos
              </h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={prevVideo}
                  className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors duration-200"
                  disabled={videoIds.length <= 1}
                >
                  ←
                </button>
                <span className="text-sm text-gray-500">
                  {currentVideoIndex + 1} of {videoIds.length}
                </span>
                <button
                  onClick={nextVideo}
                  className="w-8 h-8 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center transition-colors duration-200"
                  disabled={videoIds.length <= 1}
                >
                  →
                </button>
              </div>
            </div>

            <div className="youtube-container">
              {!isVideoLoaded && (
                <div className="absolute inset-0 bg-gray-200 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">
                      Loading educational video...
                    </p>
                  </div>
                </div>
              )}
              <iframe
                src={`https://www.youtube.com/embed/${videoIds[currentVideoIndex]}?autoplay=0&rel=0&modestbranding=1`}
                title={`Educational video for ${activity.title}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                onLoad={() => setIsVideoLoaded(true)}
                className={isVideoLoaded ? "opacity-100" : "opacity-0"}
                style={{ transition: "opacity 0.3s ease-in-out" }}
              ></iframe>
            </div>

            <p className="text-sm text-gray-500 mt-2 text-center">
              Watch these educational videos to help {kidName} with this
              activity!
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button onClick={onClose} className="btn-secondary">
              Close
            </button>
            <button
              className="btn-success"
              onClick={() => {
                // In a real app, this would mark activity as started
                alert(
                  `Great! ${kidName} is starting "${activity.title}"! Have fun learning! 🎉`
                );
              }}
            >
              Start Activity 🚀
            </button>
          </div>

          {/* Learning Tip */}
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
            <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
              <span className="mr-2">💡</span>
              Learning Tip
            </h4>
            <p className="text-gray-600 text-sm">
              Encourage {kidName} to take breaks if needed and celebrate small
              wins during this activity. Learning should be fun and stress-free!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityModal;
