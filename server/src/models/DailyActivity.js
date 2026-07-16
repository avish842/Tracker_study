import mongoose from 'mongoose';

const dailyActivitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    studyMinutes: {
      type: Number,
      default: 0,
      min: 0,
    },
    topicsCompleted: {
      type: Number,
      default: 0,
      min: 0,
    },
    subtopicsCompleted: {
      type: Number,
      default: 0,
      min: 0,
    },
    sessionsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    notesCreated: {
      type: Number,
      default: 0,
      min: 0,
    },
    xpEarned: {
      type: Number,
      default: 0,
      min: 0,
    },
    subjects: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
    }],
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

// Indexes - one record per user per day
dailyActivitySchema.index({ user: 1, date: 1 }, { unique: true });
dailyActivitySchema.index({ user: 1, date: -1 });
dailyActivitySchema.index({ date: 1 });
dailyActivitySchema.index({ isDeleted: 1 });

// Soft delete filter
dailyActivitySchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

const DailyActivity = mongoose.model('DailyActivity', dailyActivitySchema);

export default DailyActivity;
