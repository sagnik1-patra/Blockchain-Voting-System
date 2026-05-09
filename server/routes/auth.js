import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { fullName, email, password, aadhaarNumber, studentId, role } = req.body;
        
        const existingUser = await User.findOne({ $or: [{ email }, { aadhaarNumber }, { studentId }] });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 12);
        const user = new User({
            fullName,
            email,
            password: hashedPassword,
            aadhaarNumber,
            studentId,
            role: role || 'voter'
        });

        await user.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { identifier, password } = req.body; // identifier can be Aadhaar or Student ID
        
        const user = await User.findOne({
            $or: [{ aadhaarNumber: identifier }, { studentId: identifier }, { email: identifier }]
        });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                role: user.role,
                walletAddress: user.walletAddress
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Login error', error: error.message });
    }
});

export default router;
