import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    aadhaarNumber: { type: String, unique: true, sparse: true },
    studentId: { type: String, unique: true, sparse: true },
    password: { type: String, required: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ['voter', 'admin'], default: 'voter' },
    walletAddress: { type: String, unique: true, sparse: true },
    faceDescriptor: { type: Array }, // Store descriptors for face matching
    isVerified: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
export default User;
