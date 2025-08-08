const mongoose = require('mongoose');

const paperSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  grade: {
    type: String,
    required: true,
    enum: ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11 (O/L)', 'Grade 12/13 (A/L)']
  },
  subject: {
    type: String,
    required: true,
    enum: ['Mathematics', 'Science', 'Sinhala', 'English', 'Tamil', 'History', 'Commerce', 'Technology', 'Aesthetic Subjects', 'Religion']
  },
  fileUrl: {
    type: String,
    required: true
  },
  status: {
    type: String,
    required: true,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Paper', paperSchema);
