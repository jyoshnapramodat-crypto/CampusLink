// models/User.js
const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  role:       { type: String, enum: ['student','recruiter','head'], required: true },
  name:       String, fname: String, mname: String, lname: String,
  email:      { type: String, required: true, unique: true, lowercase: true },
  phone:      String, pwd: { type: String, required: true },
  uni: String, loc: String, pin: String, skills: [String],
  company: String, desig: String, inst: String, resumePath: String,
  prefRoles: [String], intCompanies: [String],
  exp: String, expYears: Number, internship: String,
  additionalFilled: { type: Boolean, default: false }
}, { timestamps: true });
module.exports = mongoose.model('User', userSchema);
