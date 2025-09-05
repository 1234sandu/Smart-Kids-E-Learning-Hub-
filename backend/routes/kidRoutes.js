const express = require("express");
const router = express.Router();
const Kid = require("../models/Kid");
const Parent = require("../models/Parent");
const aiModel = require("../ai/aiModel");

// POST /api/kids - Register a new kid and run AI analysis
router.post("/kids", async (req, res) => {
  try {
    const { kidName, kidAge, interests, challenges, parentName, parentEmail } =
      req.body;

    // Validate required fields
    if (!kidName || !kidAge || !parentName || !parentEmail) {
      return res.status(400).json({
        error:
          "Missing required fields: kidName, kidAge, parentName, parentEmail",
      });
    }

    // Find or create parent
    let parent = await Parent.findOne({ email: parentEmail });
    if (!parent) {
      parent = new Parent({
        name: parentName,
        email: parentEmail,
      });
      await parent.save();
    }

    // Prepare kid data for AI analysis
    const kidData = {
      age: parseInt(kidAge),
      interests: interests || [],
      challenges: {
        hasAttentionIssue: challenges?.hasAttentionIssue || false,
        hasLearningDifficulty: challenges?.hasLearningDifficulty || false,
        hasMotorSkillsIssue: challenges?.hasMotorSkillsIssue || false,
      },
    };

    // Run AI analysis to get engagement score
    const aiScore = aiModel.predictEngagementScore(kidData);

    // Get recommended activities with enhanced data
    const activities = aiModel.getRecommendedActivities(
      aiScore,
      kidData.interests,
      kidData.challenges
    );

    // Create new kid record
    const kid = new Kid({
      name: kidName,
      age: kidData.age,
      interests: kidData.interests,
      challenges: kidData.challenges,
      aiScore: aiScore,
      activities: activities,
      parent: parent._id,
    });

    await kid.save();

    // Add kid to parent's kids array
    parent.kids.push(kid._id);
    await parent.save();

    // Return kid data with populated parent info
    const populatedKid = await Kid.findById(kid._id).populate(
      "parent",
      "name email"
    );

    res.status(201).json({
      success: true,
      message: "Kid registered successfully and AI analysis completed",
      kid: populatedKid,
    });
  } catch (error) {
    console.error("Error registering kid:", error);
    res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// GET /api/kids/:id/dashboard - Get kid dashboard data
router.get("/kids/:id/dashboard", async (req, res) => {
  try {
    const kidId = req.params.id;

    // Find kid and populate parent info
    const kid = await Kid.findById(kidId).populate("parent", "name email");

    if (!kid) {
      return res.status(404).json({
        error: "Kid not found",
      });
    }

    // Prepare dashboard data
    const dashboardData = {
      profile: {
        name: kid.name,
        age: kid.age,
        interests: kid.interests,
        challenges: kid.challenges,
        parent: kid.parent,
      },
      aiAnalysis: {
        score: kid.aiScore,
        activities: kid.activities,
        scoreCategory: getScoreCategory(kid.aiScore),
      },
      registeredAt: kid.createdAt,
    };

    res.json({
      success: true,
      dashboard: dashboardData,
    });
  } catch (error) {
    console.error("Error fetching dashboard:", error);
    res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// GET /api/kids - Get all kids (for development/testing)
router.get("/kids", async (req, res) => {
  try {
    const kids = await Kid.find()
      .populate("parent", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      kids: kids,
    });
  } catch (error) {
    console.error("Error fetching kids:", error);
    res.status(500).json({
      error: "Internal server error",
      details: error.message,
    });
  }
});

// Helper function to categorize scores
function getScoreCategory(score) {
  if (score < 40) {
    return {
      level: "Beginner",
      description: "Starting their learning journey with basic activities",
    };
  } else if (score >= 40 && score < 70) {
    return {
      level: "Intermediate",
      description: "Ready for more engaging and interactive activities",
    };
  } else {
    return {
      level: "Advanced",
      description: "Prepared for challenging and complex activities",
    };
  }
}

module.exports = router;
