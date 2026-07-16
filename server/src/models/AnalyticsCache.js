import mongoose from 'mongoose';

const analyticsCacheSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      required: true,
      trim: true,
    },
    period: {
      type: String,
      required: true,
      trim: true,
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    expiresAt: {
      type: Date,
      required: true,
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
analyticsCacheSchema.index({ user: 1, type: 1, period: 1 }, { unique: true });
analyticsCacheSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL index
analyticsCacheSchema.index({ isDeleted: 1 });

// Soft delete filter
analyticsCacheSchema.pre(/^find/, function () {
  if (this.getOptions() && this.getOptions().includeSoftDeleted) return;
  this.where({ isDeleted: { $ne: true } });
});

const AnalyticsCache = mongoose.model('AnalyticsCache', analyticsCacheSchema);

export default AnalyticsCache;
