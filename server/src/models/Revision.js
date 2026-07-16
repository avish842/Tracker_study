import mongoose from 'mongoose';

const revisionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    topic: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Topic',
      required: true,
    },
    nextReviewDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    lastReviewDate: {
      type: Date,
      default: null,
    },
    interval: {
      type: Number,
      default: 0,
      min: 0,
    },
    easeFactor: {
      type: Number,
      default: 2.5,
      min: 1.3,
    },
    repetitions: {
      type: Number,
      default: 0,
      min: 0,
    },
    quality: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    status: {
      type: String,
      enum: ['due', 'reviewed', 'overdue'],
      default: 'due',
    },
    reviewHistory: [
      {
        date: { type: Date, default: Date.now },
        quality: { type: Number, min: 0, max: 5 },
        interval: Number,
        easeFactor: Number,
      },
    ],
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
revisionSchema.index({ user: 1, nextReviewDate: 1 });
revisionSchema.index({ user: 1, status: 1 });
revisionSchema.index({ user: 1, topic: 1 }, { unique: true });
revisionSchema.index({ nextReviewDate: 1 });
revisionSchema.index({ isDeleted: 1 });

// Soft delete filter
revisionSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

const Revision = mongoose.model('Revision', revisionSchema);

export default Revision;
