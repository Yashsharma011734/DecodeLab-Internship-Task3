const express = require('express');
const router = express.Router();
const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

// CRUD → HTTP → SQL mapping (Project 3 PDF, Slide 13)
// CREATE = POST   = SQL INSERT
// READ   = GET    = SQL SELECT
// UPDATE = PUT    = SQL UPDATE
// DELETE = DELETE = SQL DELETE

router.post('/',     createStudent);    // POST   /api/students
router.get('/',      getAllStudents);   // GET    /api/students
router.get('/:id',   getStudentById);  // GET    /api/students/:id
router.put('/:id',   updateStudent);   // PUT    /api/students/:id
router.delete('/:id',deleteStudent);   // DELETE /api/students/:id

module.exports = router;
