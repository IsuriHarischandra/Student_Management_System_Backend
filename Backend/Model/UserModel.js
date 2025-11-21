const mongoose = require("mongoose");
const schema = mongoose.Schema;

const userSchema = new schema({
    name: {
        type: String, // data type
        required: true, // validation
    },
    gmail: {
        type: String, // data type
        required: true, // validation
    },
    age: {
        type: Number, // data type
        required: true, // validation
    },
    address: {
        type: String, // data type
        required: true, // validation
    },
    phoneNumber: {
        type: Number, // data type
        required: true, // validation
    },

})

module.exports = mongoose.model(
    "UserModel" , //filename
    userSchema // function name
);