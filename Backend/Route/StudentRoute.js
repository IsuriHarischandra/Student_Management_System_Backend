const express = require('express');
const router = express.Router();

const StudentController = require("../Controller/StudentController");

router.get("/", StudentController.getAllStudents);
router.post("/", StudentController.addStudent);
router.get("/search", StudentController.searchStudents);
router.get("/studentId/:studentId", StudentController.getStudentByStudentId);
router.get('/:id', StudentController.getStudentById);
router.put('/:id', StudentController.updateStudent);
router.delete('/:id', StudentController.deleteStudent);

module.exports = router;