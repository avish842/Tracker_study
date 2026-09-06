const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  company: { type: String, required: true },
  role: { type: String, default: '' },
  ctc: { type: String, default: '' },
  location: { type: String, default: '' },
  link: { type: String, default: '' },
  jobId: { type: String, default: '' },
  deadline: { type: Date },
  appliedDate: { type: Date },
  oaDate: { type: Date },
  interviewDate: { type: Date },
  status: {
    type: String,
    enum: ['Wishlist', 'Applied', 'OA', 'Interview', 'HR', 'Selected', 'Rejected'],
    default: 'Wishlist',
  },
  referral: { type: Boolean, default: false },
  notes: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Company', companySchema);
