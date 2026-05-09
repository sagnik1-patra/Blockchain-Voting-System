import mongoose from 'mongoose';

const electionSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    contractAddress: { type: String }, // Address on blockchain
    active: { type: Boolean, default: true },
    candidates: [{
        name: { type: String, required: true },
        party: { type: String },
        photo: { type: String }, // URL to photo
        symbol: { type: String }, // URL to symbol
        blockchainId: { type: Number }
    }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
});

const Election = mongoose.model('Election', electionSchema);
export default Election;
