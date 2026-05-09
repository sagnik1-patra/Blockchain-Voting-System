import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWeb3 } from '../context/Web3Context';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, CheckCircle, ExternalLink, Timer, ChevronRight } from 'lucide-react';
import FaceVerification from './FaceVerification';

const VotingBooth = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { contract, account } = useWeb3();
    const { user } = useAuth();

    const [isVerified, setIsVerified] = useState(false);
    const [election, setElection] = useState(null);
    const [selectedCandidate, setSelectedCandidate] = useState(null);
    const [isVoting, setIsVoting] = useState(false);
    const [txHash, setTxHash] = useState(null);

    useEffect(() => {
        // Mock fetching election details
        setElection({
            title: 'University President Election 2026',
            candidates: [
                { id: 1, name: 'Alex Johnson', party: 'Progressive Alliance', symbol: '🚀' },
                { id: 2, name: 'Sarah Williams', party: 'Student Voice Party', symbol: '🌟' },
                { id: 3, name: 'David Chen', party: 'Tech & Innovation', symbol: '💻' }
            ]
        });
    }, [id]);

    const handleVote = async () => {
        if (!selectedCandidate || !contract) return;
        
        setIsVoting(true);
        try {
            const tx = await contract.castVote(id, selectedCandidate);
            await tx.wait();
            setTxHash(tx.hash);
        } catch (err) {
            console.error(err);
            alert('Voting failed: ' + (err.reason || err.message));
        } finally {
            setIsVoting(false);
        }
    };

    if (!isVerified) {
        return (
            <div className="py-20">
                <FaceVerification onVerified={() => setIsVerified(true)} />
            </div>
        );
    }

    if (txHash) {
        return (
            <div className="max-w-2xl mx-auto py-20 text-center">
                <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="glass-card"
                >
                    <CheckCircle className="w-20 h-20 text-emerald-500 mx-auto mb-6" />
                    <h2 className="text-3xl font-bold mb-4">Vote Cast Successfully!</h2>
                    <p className="text-slate-400 mb-8">
                        Your vote has been securely recorded on the blockchain. It is now immutable and transparent.
                    </p>
                    <div className="bg-white/5 p-4 rounded-lg mb-8 text-left">
                        <p className="text-xs text-slate-500 uppercase font-bold mb-2">Transaction Hash</p>
                        <p className="font-mono text-sm break-all text-blue-400">{txHash}</p>
                    </div>
                    <button 
                        onClick={() => navigate('/dashboard')}
                        className="btn-primary w-full"
                    >
                        Return to Dashboard
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="mb-12">
                <div className="flex items-center gap-2 text-blue-400 mb-2">
                    <Shield className="w-5 h-5" />
                    <span className="font-bold text-sm uppercase tracking-wider">Secure Voting Booth</span>
                </div>
                <h1 className="text-4xl font-bold">{election?.title}</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="space-y-6">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <ChevronRight className="text-blue-500" />
                        Select Candidate
                    </h2>
                    <div className="space-y-4">
                        {election?.candidates.map((candidate) => (
                            <motion.div 
                                key={candidate.id}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setSelectedCandidate(candidate.id)}
                                className={`glass-card cursor-pointer transition-all border-2 ${
                                    selectedCandidate === candidate.id 
                                    ? 'border-blue-500 bg-blue-500/10' 
                                    : 'border-white/5 hover:border-white/20'
                                }`}
                            >
                                <div className="flex items-center gap-6">
                                    <div className="text-4xl bg-white/10 w-16 h-16 flex items-center justify-center rounded-xl">
                                        {candidate.symbol}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold">{candidate.name}</h3>
                                        <p className="text-slate-400">{candidate.party}</p>
                                    </div>
                                    <div className="ml-auto">
                                        {selectedCandidate === candidate.id && (
                                            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                                <div className="w-2 h-2 bg-white rounded-full"></div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="glass-card bg-amber-500/5 border-amber-500/20">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-amber-400">
                            <Timer className="w-5 h-5" />
                            Final Review
                        </h3>
                        {selectedCandidate ? (
                            <div className="space-y-4">
                                <p className="text-slate-400">You are about to cast your vote for:</p>
                                <div className="text-2xl font-bold">
                                    {election?.candidates.find(c => c.id === selectedCandidate)?.name}
                                </div>
                                <div className="p-4 bg-white/5 rounded-lg text-sm text-slate-400">
                                    Important: Once submitted, your vote cannot be changed. This transaction will require a MetaMask signature.
                                </div>
                                <button 
                                    onClick={handleVote}
                                    disabled={isVoting}
                                    className="btn-primary w-full py-4 mt-4 flex items-center justify-center gap-2"
                                >
                                    {isVoting ? (
                                        <><RefreshCw className="animate-spin" /> Submitting to Blockchain...</>
                                    ) : 'Confirm & Cast Vote'}
                                </button>
                            </div>
                        ) : (
                            <p className="text-slate-500 italic">Please select a candidate from the list to continue.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VotingBooth;
