import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Eye, EyeOff, Lock, UserCheck, Database, ArrowRight } from 'lucide-react';

const ZkSimulation = () => {
    const [step, setStep] = useState(1);

    const steps = [
        {
            title: "Traditional Voting",
            desc: "Your identity is linked directly to your vote. The system admin or a hacker might see exactly who you voted for.",
            icon: <Eye className="w-16 h-16 text-red-400" />,
            vulnerability: "Privacy Risk: High"
        },
        {
            title: "Zero-Knowledge Proofs (ZKP)",
            desc: "ZKP allows you to prove you are a registered voter without revealing WHO you are. It's like showing a 'Golden Ticket' without showing your ID.",
            icon: <Shield className="w-16 h-16 text-blue-400" />,
            vulnerability: "Privacy Risk: Zero"
        },
        {
            title: "The ZK-Voting Flow",
            desc: "1. Create a secret key. 2. Generate a 'nullifier' (to prevent double voting). 3. Send the proof and nullifier to the blockchain. 4. Blockchain verifies the proof without knowing your identity.",
            icon: <Lock className="w-16 h-16 text-emerald-400" />,
            vulnerability: "Security: Mathematical Certainty"
        }
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 py-20">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold gradient-text mb-4">Zero-Knowledge Voting Concept</h1>
                <p className="text-slate-400">Understanding how we ensure 100% anonymity on a public blockchain</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                {steps.map((s, i) => (
                    <button 
                        key={i}
                        onClick={() => setStep(i + 1)}
                        className={`p-6 rounded-2xl transition-all ${
                            step === i + 1 ? 'glass border-blue-500 bg-blue-500/10' : 'glass border-transparent opacity-50 hover:opacity-100'
                        }`}
                    >
                        <span className="text-sm font-bold uppercase tracking-widest text-slate-500">Step {i+1}</span>
                        <h3 className="text-lg font-bold mt-1">{s.title}</h3>
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div 
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="glass-card p-12 flex flex-col items-center text-center"
                >
                    <div className="mb-8 p-6 bg-white/5 rounded-full">
                        {steps[step-1].icon}
                    </div>
                    <h2 className="text-3xl font-bold mb-6">{steps[step-1].title}</h2>
                    <p className="text-xl text-slate-400 leading-relaxed mb-8 max-w-2xl">
                        {steps[step-1].desc}
                    </p>
                    <div className="inline-block px-4 py-2 rounded-lg bg-white/5 text-sm font-mono text-blue-400">
                        {steps[step-1].vulnerability}
                    </div>
                </motion.div>
            </AnimatePresence>

            <div className="mt-20 glass-card bg-blue-500/5">
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <UserCheck className="text-blue-400" />
                    How it works in this app
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center font-bold">1</div>
                            <p className="text-slate-400">Voter authenticates using Aadhaar and Face Scan to receive a temporary ZK-Token.</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center font-bold">2</div>
                            <p className="text-slate-400">The browser generates a cryptographic proof that the voter is valid without including their ID.</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center font-bold">3</div>
                            <p className="text-slate-400">The vote is sent to the smart contract along with the proof and a one-time nullifier.</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center font-bold">4</div>
                            <p className="text-slate-400">Blockchain records the vote. Anyone can verify the proof is valid, but nobody knows who cast it.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ZkSimulation;
