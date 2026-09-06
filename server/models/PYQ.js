const mongoose = require('mongoose');

const pyqSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  subject: { type: String, required: true },
  year: { type: Number, required: true },
  attempted: { type: Number, default: 0 },
  correct: { type: Number, default: 0 },
  wrong: { type: Number, default: 0 },
  marks: { type: Number, default: 0 },
  time: { type: Number, default: 0 }, // minutes
  totalQuestions: { type: Number, default: 0 },
  notes: { type: String, default: '' },
}, { timestamps: true });

pyqSchema.virtual('accuracy').get(function () {
  if (!this.attempted) return 0;
  return Math.round((this.correct / this.attempted) * 100);
});

pyqSchema.virtual('negativeMarks').get(function () {
  return Math.round(this.wrong * 0.33 * 100) / 100;
});

pyqSchema.virtual('efficiency').get(function () {
  if (!this.time) return 0;
  return Math.round((this.correct / (this.time / 60)) * 100) / 100;
});

pyqSchema.set('toJSON', { virtuals: true });
pyqSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('PYQ', pyqSchema);
