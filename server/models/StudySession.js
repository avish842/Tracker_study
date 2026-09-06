const mongoose = require('mongoose');

const studySessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true, default: Date.now },
  subject: { type: String, required: true },
  topic: { type: String, required: true },
  duration: { type: Number, required: true }, // in minutes
  questions: { type: Number, default: 0 },
  type: { type: String, enum: ['Theory', 'PYQ', 'Revision', 'Mock'], default: 'Theory' },
  notes: { type: String, default: '' },
  productivityScore: { type: Number, default: 0 },
}, { timestamps: true });

studySessionSchema.pre('save', function (next) {
  const questionsPerHour = (this.questions / (this.duration / 60));
  this.productivityScore = Math.min(100, Math.round((this.duration / 120) * 50 + (questionsPerHour / 10) * 50));
  next();
});

module.exports = mongoose.model('StudySession', studySessionSchema);
