const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
            if (!name || !email || !password) {
                return res.status(400).json({ message: "name, email and password are required" });
            }

            const existing = await User.findOne({ email });
            if (existing) {
                return res.status(409).json({ message: "Email already registered" });
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const user = await User.create({
                name,
                email,
                password: hashedPassword
            });

            res.status(201).json({
                message: "User registered",
                user: { id: user._id, name: user.name, email: user.email }
            })
    } 
    catch (error) {
        if (error && error.code === 11000) {
            return res.status(409).json({ message: "Email already registered" });
        }

        res.status(500).json({
            message: error.message
        });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }
        
        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET 
        );  

        res.status(200).json({
            message: "Login Successful",
            token
        });
    }
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    registerUser,
    loginUser
};