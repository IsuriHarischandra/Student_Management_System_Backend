// Backend/Controller/UserController.js
const User = require("../Model/UserModel");

/**
 * Get all users
 * GET /users
 */
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find();

    if (!users || users.length === 0) {
      return res.status(404).json({ message: "No users found", users: [] });
    }

    return res.status(200).json({ users });
  } catch (err) {
    console.error("getAllUsers error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * Add a single user
 * POST /users
 * Expected JSON body: { name, gmail, age, address, phoneNumber }
 */
const addUsers = async (req, res, next) => {
  const { name, gmail, age, address, phoneNumber } = req.body;

  // Basic validation (you can extend this)
  if (!name || !gmail) {
    return res.status(400).json({ message: "Name and gmail are required" });
  }

  try {
    // Create a new User document (note: User, not user)
    const user = new User({ name, gmail, age, address, phoneNumber });
    const savedUser = await user.save();

    return res.status(201).json({ message: "User created", user: savedUser });
  } catch (err) {
    console.error("addUsers error:", err);
    return res.status(500).json({ message: "Unable to add user", error: err.message });
  }
};

/**
 * Get user by id
 * GET /users/:id
 */
const getById = async (req, res, next) => {
  const id = req.params.id;

  // Basic check for id presence
  if (!id) {
    return res.status(400).json({ message: "User id is required" });
  }

  try {
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ user });
  } catch (err) {
    console.error("getById error:", err);
    // If the id format is invalid (cast error), return 400
    if (err.name === "CastError") {
      return res.status(400).json({ message: "Invalid user id format" });
    }
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

//user update details
const updateUser = async (req, res, next) => {
    const id = req.params.id;
    const { name, gmail, age, address, phoneNumber } = req.body;

    let user;

    try{
        user = await User.findByIdAndUpdate(id,
            { name, gmail, age, address, phoneNumber });
        user = await User.save();
    }catch (err) {
        console.log(err);
    }

    // If user not found or update failed
    if(!user){
        return res.status(500).json({message: "Unable to update user details"})
    }
    return res.status(200).json({message: "User details updated", user});
};

//delete user (optional)
const deleteUser = async (req, res, next) => {
    const id = req.params.id;
    let user;

    try{
        user= await User.findByIdAndDelete(id)
    }catch (err) {
        console.log(err);
    }

    // If user not found or delete failed
    if(!user){
        return res.status(500).json({message: "Unable to delete user"})
    }
    return res.status(200).json({message: "User deleted", user});
};

exports.getAllUsers = getAllUsers;
exports.addUsers = addUsers;
exports.getById = getById;
exports.updateUser = updateUser;
exports.deleteUser = deleteUser;
