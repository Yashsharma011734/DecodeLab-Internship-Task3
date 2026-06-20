const Student = require('../models/Student');

// Pillar 3: The Action — CRUD & RESTful HTTP

// CREATE — POST /api/students
const createStudent = async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({
      success: true,
      message: 'Student successfully add ho gaya!',
      data: student,
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// READ ALL — GET /api/students
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// READ ONE — GET /api/students/:id
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, error: 'Student nahi mila!' });
    }
    res.status(200).json({ success: true, data: student });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// UPDATE — PUT /api/students/:id
const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // runValidators: schema rules update pe bhi check honge
    );
    if (!student) {
      return res.status(404).json({ success: false, error: 'Student nahi mila!' });
    }
    res.status(200).json({
      success: true,
      message: 'Student update ho gaya!',
      data: student,
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// DELETE — DELETE /api/students/:id
const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, error: 'Student nahi mila!' });
    }
    res.status(200).json({
      success: true,
      message: `"${student.name}" delete ho gaya!`,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
