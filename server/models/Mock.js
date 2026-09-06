const mongoose = require('mongoose');

const mockSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  date: { type: Date, required: true, default: Date.now },
  score: { type: Number, required: true },
  totalMarks: { type: Number, default: 100 },
  attempted: { type: Number, default: 0 },
  correct: { type: Number, default: 0 },
  wrong: { type: Number, default: 0 },
  time: { type: Number, default: 180 }, // minutes
  weakSubjects: [{ type: String }],
  notes: { type: String, default: '' },
}, { timestamps: true });

mockSchema.virtual('accuracy').get(function () {
  if (!this.attempted) return 0;
  return Math.round((this.correct / this.attempted) * 100);
});

mockSchema.virtual('negativeMarks').get(function () {
  return Math.round(this.wrong * 0.33 * 100) / 100;
});

mockSchema.set('toJSON', { virtuals: true });
mockSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Mock', mockSchema);
