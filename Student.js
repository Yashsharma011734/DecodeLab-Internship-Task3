const mongoose = require('mongoose');

// Pillar 1: The Blueprint — Schema & Design
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],  // NOT NULL
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,          // UNIQUE constraint — duplicate emails nahi chalenge
      lowercase: true,
      trim: true,
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      unique: true,          // UNIQUE constraint
      trim: true,
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
      enum: [                // CHECK constraint — sirf yeh values allowed hain
        'Full Stack Development',
        'Data Science',
        'UI/UX Design',
        'Cyber Security',
      ],
    },
    marks: {
      type: Number,
      min: [0, 'Marks cannot be negative'],      // CHECK constraint
      max: [100, 'Marks cannot exceed 100'],     // CHECK constraint
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // createdAt aur updatedAt auto-generate hoga
  }
);

module.exports = mongoose.model('Student', studentSchema);
