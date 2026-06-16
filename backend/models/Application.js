const mongoose = require('mongoose');
const appSchema = new mongoose.Schema({
  jobId:        { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  studentId:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  studentName:  String,
  studentEmail: String,
  company:      String,
  role:         String,
  recruiterId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status:       { type: String, default: 'applied', enum: ['applied','in_progress','selected','rejected'] },
  currentRound: { type: Number, default: 0 },
  roundResults: [String],   // array of 'passed' | 'failed'
  appliedAt:    { type: Date, default: Date.now },
}, { timestamps: true });
module.exports = mongoose.model('Application', appSchema);
