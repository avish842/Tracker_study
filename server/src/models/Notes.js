import mongoose from 'mongoose';

const notesSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [300, 'Title cannot exceed 300 characters'],
    },
    content: {
      type: String,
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
    isPinned: {
      type: Boolean,
      default: false,
    },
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
notesSchema.index({ user: 1, createdAt: -1 });
notesSchema.index({ user: 1, subject: 1 });
notesSchema.index({ user: 1, topic: 1 });
notesSchema.index({ user: 1, isPinned: -1, createdAt: -1 });
notesSchema.index({ user: 1, isFavorite: 1 });
notesSchema.index({ tags: 1 });
notesSchema.index({ isDeleted: 1 });
notesSchema.index({ title: 'text', content: 'text', tags: 'text' });

// Soft delete filter
notesSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

const Notes = mongoose.model('Notes', notesSchema);

export default Notes;
