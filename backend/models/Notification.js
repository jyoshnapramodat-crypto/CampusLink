const mongoose = require('mongoose');
const notifSchema = new mongoose.Schema({
  userId:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title:   String,
  msg:     String,
  icon:    String,
  type:    String,
  read:    { type: Boolean, default: false },
  time:    { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('Notification', notifSchema);
