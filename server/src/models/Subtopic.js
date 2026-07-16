import mongoose from 'mongoose';

const subtopicSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Subtopic name is required'],
      trim: true,
      maxlength: [200, 'Subtopic name cannot exceed 200 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: '',
    },
    topic: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Topic',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['not-started', 'in-progress', 'completed'],
      default: 'not-started',
    },
    order: {
      type: Number,
      default: 0,
    },
    isCompleted: {
      type: Boolean,
      default: false,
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
subtopicSchema.index({ topic: 1, user: 1 });
subtopicSchema.index({ topic: 1, order: 1 });
subtopicSchema.index({ user: 1, isCompleted: 1 });
subtopicSchema.index({ isDeleted: 1 });

// Soft delete filter
subtopicSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

const Subtopic = mongoose.model('Subtopic', subtopicSchema);

export default Subtopic;
