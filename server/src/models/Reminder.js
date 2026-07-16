import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Reminder title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    message: {
      type: String,
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
      default: '',
    },
    scheduledAt: {
      type: Date,
      required: [true, 'Scheduled time is required'],
    },
    type: {
      type: String,
      enum: ['revision', 'deadline', 'custom'],
      default: 'custom',
    },
    status: {
      type: String,
      enum: ['pending', 'sent', 'dismissed'],
      default: 'pending',
    },
    relatedModel: {
      type: String,
      enum: ['Subject', 'Topic', 'Goal', 'Revision', null],
      default: null,
    },
    relatedId: {
      type: mongoose.Schema.Types.ObjectId,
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
reminderSchema.index({ user: 1, scheduledAt: 1 });
reminderSchema.index({ user: 1, status: 1 });
reminderSchema.index({ scheduledAt: 1, status: 1 });
reminderSchema.index({ isDeleted: 1 });

// Soft delete filter
reminderSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

const Reminder = mongoose.model('Reminder', reminderSchema);

export default Reminder;
