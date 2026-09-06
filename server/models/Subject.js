const mongoose = require('mongoose');

const topicSchema = new mongoose.Schema({
  subjectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true },
  name: { type: String, required: true },
  completed: { type: Boolean, default: false },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
  confidence: { type: Number, min: 1, max: 5, default: 3 },
  notes: { type: String, default: '' },
  completedDate: { type: Date },
  lastRevised: { type: Date },
  nextRevision: { type: Date },
  revisionStage: { type: Number, default: 0 },
}, { timestamps: true });

const subjectSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true, unique: true },
  order: { type: Number, default: 0 },
  topics: [topicSchema],
}, { timestamps: true });

subjectSchema.virtual('progress').get(function () {
  if (!this.topics.length) return 0;
  const done = this.topics.filter(t => t.completed).length;
  return Math.round((done / this.topics.length) * 100);
});

subjectSchema.set('toJSON', { virtuals: true });
subjectSchema.set('toObject', { virtuals: true });

const Subject = mongoose.model('Subject', subjectSchema);
module.exports = Subject;
