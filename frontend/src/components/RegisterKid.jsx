import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { API_ENDPOINTS } from "../config/api";

const RegisterKid = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    kidName: "",
    kidAge: "",
    interests: [],
    challenges: {
      hasAttentionIssue: false,
      hasLearningDifficulty: false,
      hasMotorSkillsIssue: false,
    },
    parentName: "",
    parentEmail: "",
  });

  const interestOptions = [
    "Drawing & Art",
    "Reading & Stories",
    "Math & Numbers",
    "Science & Experiments",
    "Music & Dancing",
    "Sports & Physical Activity",
    "Building & Construction",
    "Video Games",
    "Nature & Animals",
    "Cooking & Food",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInterestToggle = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleChallengeToggle = (challenge) => {
    setFormData((prev) => ({
      ...prev,
      challenges: {
        ...prev.challenges,
        [challenge]: !prev.challenges[challenge],
      },
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(API_ENDPOINTS.REGISTER_KID, formData);

      if (response.data.success) {
        // Navigate to dashboard with the kid's ID
        navigate(`/dashboard/${response.data.kid._id}`);
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "An error occurred while registering the kid."
      );
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto slide-in-up">
      <div className="card p-12 glow-effect">
        <div className="text-center mb-8">
          <div className="floating-animation mb-4">
            <h2 className="text-4xl font-bold gradient-text mb-4">
              🌟 Register Your Child
            </h2>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Help us create a personalized learning experience powered by AI for
            your child's unique journey
          </p>
        </div>

        {error && (
          <div className="bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-xl mb-8 slide-in-up">
            <div className="flex items-center">
              <span className="text-2xl mr-3">⚠️</span>
              <div>
                <p className="font-semibold">Oops! Something went wrong</p>
                <p className="text-sm">{error}</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-10">
          {/* Enhanced Parent Information */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100 slide-in-left">
            <h3 className="text-2xl font-bold gradient-text mb-6 flex items-center">
              👨‍👩‍👧‍👦 Parent Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Parent Name *
                </label>
                <input
                  type="text"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="parentEmail"
                  value={formData.parentEmail}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                />
              </div>
            </div>
          </div>

          {/* Enhanced Kid Information */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-100 slide-in-right">
            <h3 className="text-2xl font-bold gradient-text mb-6 flex items-center">
              🧒 Child Information
            </h3>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Child's Name *
                </label>
                <input
                  type="text"
                  name="kidName"
                  value={formData.kidName}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Age *
                </label>
                <select
                  name="kidAge"
                  value={formData.kidAge}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                >
                  <option value="">Select age</option>
                  {Array.from({ length: 16 }, (_, i) => i + 3).map((age) => (
                    <option key={age} value={age}>
                      {age} years old
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Interests */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                What does your child enjoy? (Select all that apply)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleInterestToggle(interest)}
                    className={`p-3 rounded-lg border-2 text-sm font-medium transition-all duration-200 ${
                      formData.interests.includes(interest)
                        ? "border-primary-500 bg-primary-50 text-primary-700"
                        : "border-gray-200 bg-white text-gray-700 hover:border-primary-300"
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            {/* Challenges */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Are there any challenges we should be aware of? (Optional)
              </label>
              <div className="space-y-3">
                {[
                  {
                    key: "hasAttentionIssue",
                    label: "Attention difficulties (ADHD, focus issues)",
                  },
                  {
                    key: "hasLearningDifficulty",
                    label:
                      "Learning difficulties (dyslexia, processing issues)",
                  },
                  {
                    key: "hasMotorSkillsIssue",
                    label: "Motor skills challenges (fine/gross motor)",
                  },
                ].map((challenge) => (
                  <label
                    key={challenge.key}
                    className="flex items-center cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={formData.challenges[challenge.key]}
                      onChange={() => handleChallengeToggle(challenge.key)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <span className="ml-3 text-sm text-gray-700">
                      {challenge.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced Submit Button */}
          <div className="text-center slide-in-up">
            <button
              type="submit"
              disabled={loading}
              className={`btn-primary px-12 py-4 text-xl font-bold ${
                loading ? "opacity-75 cursor-not-allowed" : ""
              } glow-effect`}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-3 border-white border-t-transparent mr-3"></div>
                  <span>🧠 AI is analyzing...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <span>🚀</span>
                  <span>Get Personalized AI Recommendations</span>
                  <span>✨</span>
                </div>
              )}
            </button>

            {!loading && (
              <p className="mt-4 text-sm text-gray-500 max-w-md mx-auto">
                Our advanced AI will analyze your child's profile in seconds!
              </p>
            )}
          </div>
        </form>

        <div className="mt-12 text-center slide-in-up">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100">
            <h4 className="font-bold text-gray-800 mb-3 flex items-center justify-center">
              <span className="mr-2">🤖</span>
              How Our AI Works
            </h4>
            <p className="text-gray-600 leading-relaxed">
              Our advanced AI analyzes your child's age, interests, learning
              style, and any special considerations to create a completely
              personalized learning experience with interactive activities and
              educational videos.
            </p>
            <div className="flex justify-center space-x-6 mt-4 text-sm">
              <div className="flex items-center text-blue-600">
                <span className="mr-1">🎯</span>
                <span>Personalized</span>
              </div>
              <div className="flex items-center text-green-600">
                <span className="mr-1">🛡️</span>
                <span>Safe Content</span>
              </div>
              <div className="flex items-center text-purple-600">
                <span className="mr-1">📚</span>
                <span>Educational</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterKid;
