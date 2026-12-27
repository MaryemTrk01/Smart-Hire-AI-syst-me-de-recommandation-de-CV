
const mongoose = require("mongoose");

const emailSchema = new mongoose.Schema({
  messageId: { type: String, unique: true, required: true },
  senderName: { type: String },
  senderEmail: { type: String },
  subject: { type: String },
  jobTitle: { type: String },
  pdfPath: { type: String },
}, { timestamps: true });

emailSchema.index({ senderEmail: 1, subject: 1, pdfPath: 1 }, { unique: true });

module.exports = mongoose.model("Email", emailSchema);
