const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  targetScore: { type: Number, default: 65 },
  targetAIR: { type: Number, default: 500 },
  studyGoalHours: { type: Number, default: 8 },
  darkMode: { type: Boolean, default: false },
  gateDate: { type: Date, default: new Date('2027-02-07') },
  siteName: { type: String, default: 'GATE Command Center' },
  showGoals: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);
