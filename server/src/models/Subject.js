import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Subject name is required'],
      trim: true,
      maxlength: [200, 'Subject name cannot exceed 200 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
      default: '',
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      default: null,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    totalTopics: {
      type: Number,
      default: 0,
      min: 0,
    },
    completedTopics: {
      type: Number,
      default: 0,
      min: 0,
    },
    estimatedHours: {
      type: Number,
      default: 0,
      min: 0,
    },
    spentHours: {
      type: Number,
      default: 0,
      min: 0,
    },
    deadline: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ['not-started', 'in-progress', 'completed', 'on-hold', 'overdue'],
      default: 'not-started',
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
subjectSchema.index({ user: 1, name: 1 });
subjectSchema.index({ user: 1, category: 1 });
subjectSchema.index({ user: 1, status: 1 });
subjectSchema.index({ user: 1, deadline: 1 });
subjectSchema.index({ isDeleted: 1 });
subjectSchema.index({ name: 'text', description: 'text' });

// Soft delete filter
subjectSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

// Update progress based on completed/total topics
subjectSchema.methods.updateProgress = function () {
  if (this.totalTopics === 0) {
    this.progress = 0;
  } else {
    this.progress = Math.round((this.completedTopics / this.totalTopics) * 100);
  }

  if (this.progress === 100) {
    this.status = 'completed';
  } else if (this.progress > 0) {
    this.status = 'in-progress';
  }

  return this;
};

const Subject = mongoose.model('Subject', subjectSchema);

export default Subject;
