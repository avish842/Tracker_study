import mongoose from 'mongoose';

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Resource title is required'],
      trim: true,
      maxlength: [300, 'Title cannot exceed 300 characters'],
    },
    url: {
      type: String,
      required: [true, 'Resource URL is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: ['video', 'article', 'book', 'course', 'documentation', 'other'],
      default: 'other',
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
    tags: [{
      type: String,
      trim: true,
      lowercase: true,
    }],
    isFavorite: {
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
resourceSchema.index({ user: 1, createdAt: -1 });
resourceSchema.index({ user: 1, subject: 1 });
resourceSchema.index({ user: 1, topic: 1 });
resourceSchema.index({ user: 1, type: 1 });
resourceSchema.index({ user: 1, isFavorite: 1 });
resourceSchema.index({ tags: 1 });
resourceSchema.index({ isDeleted: 1 });
resourceSchema.index({ title: 'text', description: 'text', tags: 'text' });

// Soft delete filter
resourceSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

const Resource = mongoose.model('Resource', resourceSchema);

export default Resource;
