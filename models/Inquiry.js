const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    material: {
      type: String,
      enum: ["Stone Aggregate", "10mm","20mm","GSB", "Sand", "M-Sand", "Other"],
      default: "Other",
    },
    quantity: { type: String, trim: true },
    location: { type: String, trim: true },
    message: { type: String, trim: true },
    status: {
      type: String,
      enum: ["new", "contacted", "closed"],
      default: "new",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Inquiry", inquirySchema);
