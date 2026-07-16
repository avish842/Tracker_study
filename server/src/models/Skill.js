import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
      maxlength: [200, 'Skill name cannot exceed 200 characters'],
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
    level: {
      type: Number,
      default: 1,
      min: 1,
    },
    xp: {
      type: Number,
      default: 0,
      min: 0,
    },
    proficiency: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert'],
      default: 'beginner',
    },
    targetProficiency: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert'],
      default: 'advanced',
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
skillSchema.index({ user: 1, name: 1 });
skillSchema.index({ user: 1, category: 1 });
skillSchema.index({ user: 1, proficiency: 1 });
skillSchema.index({ isDeleted: 1 });
skillSchema.index({ name: 'text', description: 'text' });

// Soft delete filter
skillSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

const Skill = mongoose.model('Skill', skillSchema);

export default Skill;
