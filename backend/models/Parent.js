const mongoose = require("mongoose");

const parentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    kids: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Kid",
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Parent", parentSchema);
