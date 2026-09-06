const mongoose = require('mongoose');

const REVISION_INTERVALS = [1, 3, 7, 15, 30, 60]; // days

const revisionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  topicId: { type: mongoose.Schema.Types.ObjectId, required: true },
  topicName: { type: String, required: true },
  subjectName: { type: String, required: true },
  revisionNo: { type: Number, default: 1 },
  date: { type: Date, default: Date.now },
  minutes: { type: Number, default: 30 },
  confidence: { type: Number, min: 1, max: 5, default: 3 },
}, { timestamps: true });

module.exports = mongoose.model('Revision', revisionSchema);
module.exports.REVISION_INTERVALS = REVISION_INTERVALS;
