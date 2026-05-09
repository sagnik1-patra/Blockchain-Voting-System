import mongoose from 'mongoose';

const securityLogSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    action: { type: String, required: true }, // 'LOGIN', 'VOTE_ATTEMPT', 'FACE_MISMATCH'
    details: { type: String },
    ipAddress: { type: String },
    userAgent: { type: String },
    status: { type: String, enum: ['SUCCESS', 'FAILURE', 'SUSPICIOUS'], default: 'SUCCESS' },
    timestamp: { type: Date, default: Date.now }
});

const SecurityLog = mongoose.model('SecurityLog', securityLogSchema);
export default SecurityLog;
