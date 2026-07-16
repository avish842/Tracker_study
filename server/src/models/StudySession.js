import mongoose from 'mongoose';

const studySessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      default: null,
    },
    topic: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Topic',
      default: null,
    },
    startTime: {
      type: Date,
      required: [true, 'Start time is required'],
    },
    endTime: {
      type: Date,
      default: null,
    },
    duration: {
      type: Number,
      default: 0,
      min: 0,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [2000, 'Notes cannot exceed 2000 characters'],
      default: '',
    },
    type: {
      type: String,
      enum: ['study', 'revision', 'practice'],
      default: 'study',
    },
    xpEarned: {
      type: Number,
      default: 0,
      min: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isPaused: {
      type: Boolean,
      default: false,
    },
    pausedAt: {
      type: Date,
      default: null,
    },
    totalPausedDuration: {
      type: Number,
      default: 0,
      min: 0,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.__v;
        delete ret.isDeleted;
        return ret;
      },
    },
  }
);

// Indexes
studySessionSchema.index({ user: 1, startTime: -1 });
studySessionSchema.index({ user: 1, subject: 1 });
studySessionSchema.index({ user: 1, topic: 1 });
studySessionSchema.index({ user: 1, isActive: 1 });
studySessionSchema.index({ user: 1, type: 1 });
studySessionSchema.index({ startTime: 1, endTime: 1 });
studySessionSchema.index({ isDeleted: 1 });

// Soft delete filter
studySessionSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

// Calculate duration before saving
studySessionSchema.pre('save', function (next) {
  if (this.startTime && this.endTime) {
    const totalMs = this.endTime.getTime() - this.startTime.getTime();
    this.duration = Math.max(0, Math.round((totalMs / 60000) - this.totalPausedDuration));
  }
  next();
});

const StudySession = mongoose.model('StudySession', studySessionSchema);

export default StudySession;
