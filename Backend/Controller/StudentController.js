const Student = require("../Model/StudentModel");

/**
 * Get all students
 * GET /students
 */
const getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find();

    if (!students || students.length === 0) {
      return res.status(404).json({ message: "No students found", students: [] });
    }

    return res.status(200).json({ students });
  } catch (err) {
    console.error("getAllStudents error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * Add a single student
 * POST /students
 */
const addStudent = async (req, res, next) => {
  const { name, email, age, address, phoneNumber, studentId, course, grade } = req.body;

  // Validation
  if (!name || !email || !studentId) {
    return res.status(400).json({ message: "Name, email and student ID are required" });
  }

  try {
    // Check if student already exists
    const existingStudent = await Student.findOne({ 
      $or: [{ email }, { studentId }] 
    });

    if (existingStudent) {
      return res.status(400).json({ message: "Student with this email or student ID already exists" });
    }

    // Create new student WITHOUT password (for management system)
    const student = new Student({ 
      name, 
      email, 
      age: age || 0, 
      address: address || '', 
      phoneNumber: phoneNumber || '', 
      studentId, 
      course: course || '', 
      grade: grade || 'Not Set',
      password: 'no-password', // Default value since this is management-only
      status: 'active'

    });
    
    const savedStudent = await student.save();

    return res.status(201).json({ 
      message: "Student added successfully", 
      student: savedStudent 
    });
  } catch (err) {
    console.error("addStudent error:", err);
    if (err.code === 11000) {
      return res.status(400).json({ message: "Student ID or Email already exists" });
    }
    return res.status(500).json({ message: "Unable to add student", error: err.message });
  }
};

/**
 * Get student by id
 * GET /students/:id
 */
const getStudentById = async (req, res, next) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).json({ message: "Student id is required" });
  }

  try {
    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({ student });
  } catch (err) {
    console.error("getStudentById error:", err);
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid student id format" });
    }
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update student details
const updateStudent = async (req, res, next) => {
    const id = req.params.id;
    const { name, email, age, address, phoneNumber, course, grade } = req.body;

    try {
        const student = await Student.findByIdAndUpdate(
            id,
            { name, email, age, address, phoneNumber, course, grade },
            { 
                new: true, // Return updated document
                runValidators: true // Run model validations
            }
        );

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        return res.status(200).json({ 
            message: "Student details updated successfully", 
            student 
        });
    } catch (err) {
        console.error("updateStudent error:", err);
        
        if (err.name === "CastError") {
            return res.status(400).json({ message: "Invalid student ID format" });
        }
        
        if (err.name === "ValidationError") {
            return res.status(400).json({ 
                message: "Validation failed", 
                error: err.message 
            });
        }
        
        return res.status(500).json({ 
            message: "Unable to update student details", 
            error: err.message 
        });
    }
};

// Delete student
const deleteStudent = async (req, res, next) => {
    const id = req.params.id;

    try {
        const student = await Student.findByIdAndDelete(id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        return res.status(200).json({ message: "Student deleted", student });
    } catch (err) {
        console.error("deleteStudent error:", err);
        return res.status(500).json({ message: "Unable to delete student", error: err.message });
    }
};

// Search students
const searchStudents = async (req, res, next) => {
    const { query } = req.query;
    
    try {
        const students = await Student.find({
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { email: { $regex: query, $options: 'i' } },
                { studentId: { $regex: query, $options: 'i' } },
                { course: { $regex: query, $options: 'i' } }
            ]
        });

        return res.status(200).json({ students });
    } catch (err) {
        console.error("searchStudents error:", err);
        return res.status(500).json({ message: "Search failed", error: err.message });
    }
};

// Get student by studentId
const getStudentByStudentId = async (req, res, next) => {
    const { studentId } = req.params;

    try {
        const student = await Student.findOne({ studentId });

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        return res.status(200).json({ student });
    } catch (err) {
        console.error("getStudentByStudentId error:", err);
        return res.status(500).json({ message: "Server error", error: err.message });
    }
};

exports.getAllStudents = getAllStudents;
exports.addStudent = addStudent;
exports.getStudentById = getStudentById;
exports.updateStudent = updateStudent;
exports.deleteStudent = deleteStudent;
exports.searchStudents = searchStudents;
exports.getStudentByStudentId = getStudentByStudentId;