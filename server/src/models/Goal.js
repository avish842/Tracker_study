import mongoose from 'mongoose';

const goalSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Goal title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
      default: '',
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['daily', 'weekly', 'monthly', 'custom'],
      default: 'custom',
    },
    target: {
      type: Number,
      required: [true, 'Target is required'],
      min: 1,
    },
    current: {
      type: Number,
      default: 0,
      min: 0,
    },
    unit: {
      type: String,
      enum: ['hours', 'minutes', 'topics', 'sessions', 'notes', 'subtopics'],
      default: 'minutes',
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    endDate: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'failed', 'paused'],
      default: 'active',
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      default: null,
    },
    completedAt: {
      type: Date,
      default: null,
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
goalSchema.index({ user: 1, status: 1 });
goalSchema.index({ user: 1, type: 1 });
goalSchema.index({ user: 1, endDate: 1 });
goalSchema.index({ user: 1, createdAt: -1 });
goalSchema.index({ isDeleted: 1 });

// Soft delete filter
goalSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

// Check completion
goalSchema.methods.checkCompletion = function () {
  if (this.current >= this.target && this.status === 'active') {
    this.status = 'completed';
    this.completedAt = new Date();
  }
  return this;
};

const Goal = mongoose.model('Goal', goalSchema);

export default Goal;
