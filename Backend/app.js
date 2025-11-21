const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const userRouter = require("./Route/UserRoute");
const studentRouter = require("./Route/StudentRoute");
const authRouter = require("./Route/authRoute");

const app = express();

// CORS Configuration
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

// Routes
app.use("/users", userRouter);
app.use("/students", studentRouter);
app.use("/auth", authRouter);

// Test route
app.get("/", (req, res) => {
  res.json({ message: "Backend is working!" });
});

// Use the corrected connection string
const MONGODB_URI = "mongodb+srv://IsuHarischandra:UP1hfdAJqeRmghtO@cluster0.kuwgf61.mongodb.net/student-management-system?retryWrites=true&w=majority";

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 30000,
})

.then(() => {
  console.log("Connected to MongoDB successfully!");
  app.listen(5000, () => {
    console.log("Server is running on port 5000");
  });
})
.catch((err) => {
  console.log("MongoDB connection error:", err.message);
});