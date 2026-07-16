import mongoose from 'mongoose';

const achievementSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    badge: {
      type: String,
      required: [true, 'Badge key is required'],
    },
    name: {
      type: String,
      required: [true, 'Achievement name is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    icon: {
      type: String,
      default: '🏆',
    },
    unlockedAt: {
      type: Date,
      default: Date.now,
    },
    xpAwarded: {
      type: Number,
      default: 0,
      min: 0,
    },
    category: {
      type: String,
      enum: ['study', 'streak', 'completion', 'social'],
      default: 'study',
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

// Indexes - a user can only unlock each badge once
achievementSchema.index({ user: 1, badge: 1 }, { unique: true });
achievementSchema.index({ user: 1, category: 1 });
achievementSchema.index({ user: 1, unlockedAt: -1 });
achievementSchema.index({ isDeleted: 1 });

// Soft delete filter
achievementSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

const Achievement = mongoose.model('Achievement', achievementSchema);

export default Achievement;
