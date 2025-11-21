const mongoose = require("mongoose");
const schema = mongoose.Schema;

const studentSchema = new schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: String,
        required: true,
    },
    studentId: {
        type: String,
        required: true,
        unique: true
    },
    course: {
        type: String,
        required: true
    },
    grade: {
        type: String,
        required: true
    },

    password: {  // Add password field for authentication
        type: String,
        required: true
    },

    enrollmentDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'suspended'],
        default: 'active'
    }

})

module.exports = mongoose.model(
    "Student",
    studentSchema
);