const mongoose = require('mongoose');
const jobSchema = new mongoose.Schema({
  recruiterId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  recruiterName: String,
  company:    { type: String, required: true },
  role:       { type: String, required: true },
  openings:   Number,
  deadline:   String,
  package:    String,
  location:   String,
  skills:     [String],
  eligibility: String,
  rounds:     Number,
  roundDescs: [String],
  desc:       String,
}, { timestamps: true });
module.exports = mongoose.model('Job', jobSchema);
