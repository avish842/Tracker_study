import mongoose from 'mongoose';

const topicSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Topic name is required'],
      trim: true,
      maxlength: [200, 'Topic name cannot exceed 200 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
      default: '',
    },
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    parent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Topic',
      default: null,
    },
    order: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['not-started', 'in-progress', 'completed', 'revision'],
      default: 'not-started',
    },
    completionPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    estimatedMinutes: {
      type: Number,
      default: 0,
      min: 0,
    },
    spentMinutes: {
      type: Number,
      default: 0,
      min: 0,
    },
    deadline: {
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
topicSchema.index({ subject: 1, user: 1 });
topicSchema.index({ user: 1, status: 1 });
topicSchema.index({ parent: 1 });
topicSchema.index({ subject: 1, order: 1 });
topicSchema.index({ isDeleted: 1 });
topicSchema.index({ name: 'text', description: 'text' });

// Soft delete filter
topicSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

const Topic = mongoose.model('Topic', topicSchema);

export default Topic;
