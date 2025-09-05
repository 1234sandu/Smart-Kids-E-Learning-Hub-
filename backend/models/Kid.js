const mongoose = require("mongoose");

const kidSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      min: 3,
      max: 18,
    },
    interests: [
      {
        type: String,
        trim: true,
      },
    ],
    challenges: {
      hasAttentionIssue: {
        type: Boolean,
        default: false,
      },
      hasLearningDifficulty: {
        type: Boolean,
        default: false,
      },
      hasMotorSkillsIssue: {
        type: Boolean,
        default: false,
      },
    },
    aiScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    activities: [
      {
        title: {
          type: String,
          required: true,
        },
        category: {
          type: String,
          required: true,
        },
        description: {
          type: String,
          required: true,
        },
        duration: {
          type: String,
          required: true,
        },
        difficulty: {
          type: String,
          enum: ["Easy", "Medium", "Hard"],
          required: true,
        },
        materials: [String],
        youtubeSearch: {
          type: String,
          required: true,
        },
        icon: {
          type: String,
          required: true,
        },
        tags: [String],
      },
    ],
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Parent",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Method to get activity recommendations based on score
kidSchema.methods.getRecommendedActivities = function () {
  if (this.aiScore < 40) {
    return ["Coloring Time", "Puzzle Play"];
  } else if (this.aiScore >= 40 && this.aiScore < 70) {
    return ["Story Builder", "Math Fun"];
  } else {
    return ["Science Experiment", "Team Sport"];
  }
};

module.exports = mongoose.model("Kid", kidSchema);
