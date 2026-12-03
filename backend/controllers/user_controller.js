const Model = require('../models/user');
const { formatObject } = require('../utils/util_functions');
const { createToken } = require('../middleware/auth');

// Fetch all users
async function getUsers(req, res, next) {
    try {
        const users = await Model.find();
        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users.map(doc => formatObject(doc)),
        });
    } catch (error) {
        next(error);
    }
}


// Fetch a single user by ID
async function getUserById(req, res, next) {
    try {
        const user = await Model.findById(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: formatObject(user),
        });

    } catch (error) {
        next(error);
    }
}

// Create a new user (password is hashed by the model's pre-save hook)
async function createUser(req, res, next) {
    try {
        const user = await Model.create(req.body);
        res.status(201).json({
            success: true,
            message: "User added successfully",
            data: formatObject(user),
        });
    } catch (error) {
        next(error);
    }
}

// Sign up a new user and return a token so the frontend can sign them straight in
async function signUp(req, res, next) {
    try {
        const { firstname, lastname, email, password } = req.body;

        if (!firstname || !lastname || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "First name, last name, email, and password are required.",
            });
        }

        const existingUser = await Model.findOne({ email: email.toLowerCase().trim() });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with that email already exists.",
            });
        }

        const user = await Model.create({ firstname, lastname, email, password });
        const token = createToken(user);

        res.status(201).json({
            success: true,
            message: "Account created successfully",
            token,
            data: formatObject(user),
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "An account with that email already exists.",
            });
        }
        next(error);
    }
}

// Authenticate a user and return a JWT token
async function signIn(req, res, next) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required.",
            });
        }

        const user = await Model.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password.",
            });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password.",
            });
        }

        const token = createToken(user);

        res.status(200).json({
            success: true,
            message: "Signed in successfully",
            token,
            data: formatObject(user),
        });
    } catch (error) {
        next(error);
    }
}

// Update an existing user by ID
async function updateUser(req, res, next) {
    try {
        const updates = { ...req.body, updated: Date.now() };

        // findByIdAndUpdate skips the pre-save hook, so hash here explicitly
        if (updates.password) {
            updates.password = await Model.hashPassword(updates.password);
        } else {
            delete updates.password;
        }

        const user = await Model.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: formatObject(user),
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "An account with that email already exists.",
            });
        }
        next(error);
    }
}

// Delete a user by ID
async function deleteUser(req, res, next) {
    try {
        const user = await Model.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "User deleted successfully",
        });
    } catch (error) {
        next(error);
    }
}


module.exports = { getUsers, createUser, getUserById, signUp, signIn, updateUser, deleteUser };
