const Student = require("../Model/StudentModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "your-secret-key-here"; // Change this in production

// Student Registration
const registerStudent = async (req, res, next) => {
  const { name, email, age, address, phoneNumber, studentId, course, grade, password } = req.body;

  // Validation
  if (!name || !email || !studentId || !password) {
    return res.status(400).json({ message: "Name, email, student ID and password are required" });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  try {
    // Check if student already exists
    const existingStudent = await Student.findOne({ 
      $or: [{ email }, { studentId }] 
    });

    if (existingStudent) {
      return res.status(400).json({ 
        message: "Student with this email or student ID already exists" 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new student
    const student = new Student({ 
      name, 
      email, 
      age, 
      address, 
      phoneNumber, 
      studentId, 
      course, 
      grade,
      password: hashedPassword

    });
    
    const savedStudent = await student.save();

    // Generate JWT token
    const token = jwt.sign(
      { studentId: savedStudent._id, email: savedStudent.email },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    return res.status(201).json({ 
      message: "Student registered successfully", 
      token,
      student: {
        id: savedStudent._id,
        name: savedStudent.name,
        email: savedStudent.email,
        studentId: savedStudent.studentId,
        course: savedStudent.course
      }
    });
  } catch (err) {
    console.error("registerStudent error:", err);
    return res.status(500).json({ message: "Unable to register student", error: err.message });
  }
};

// Student Login
const loginStudent = async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    // Find student by email
    const student = await Student.findOne({ email });

    if (!student) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, student.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { studentId: student._id, email: student.email },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    return res.status(200).json({ 
      message: "Login successful", 
      token,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        studentId: student.studentId,
        course: student.course
      }
    });
  } catch (err) {
    console.error("loginStudent error:", err);
    return res.status(500).json({ message: "Login failed", error: err.message });
  }
};

// Get current student profile
const getCurrentStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.studentId).select("-password");
    
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({ student });
  } catch (err) {
    console.error("getCurrentStudent error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]; // Bearer token

  if (!token) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.studentId = decoded.studentId;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

exports.registerStudent = registerStudent;
exports.loginStudent = loginStudent;
exports.getCurrentStudent = getCurrentStudent;
exports.verifyToken = verifyToken;