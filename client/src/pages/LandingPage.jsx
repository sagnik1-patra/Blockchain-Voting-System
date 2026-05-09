import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Database, Lock, CheckCircle } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center"
            >
                <h1 className="text-6xl font-extrabold tracking-tight sm:text-7xl mb-6">
                    <span className="block">Transparent & Secure</span>
                    <span className="gradient-text">Blockchain Voting</span>
                </h1>
                <p className="mt-6 text-xl text-slate-400 max-w-3xl mx-auto">
                    The next generation of e-governance. Secure, tamper-proof, and AI-verified voting system for organizations and governments.
                </p>
                <div className="mt-10 flex justify-center gap-4">
                    <Link to="/register" className="btn-primary text-lg px-10 py-4">
                        Get Started
                    </Link>
                    <Link to="/login" className="glass px-10 py-4 rounded-lg font-bold hover:bg-white/10 transition-all">
                        Login
                    </Link>
                </div>
            </motion.div>

            <div className="mt-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { title: 'Blockchain Secured', icon: <Database className="w-8 h-8 text-blue-400" />, desc: 'Immutable records stored on the Polygon network.' },
                    { title: 'AI Verification', icon: <Shield className="w-8 h-8 text-emerald-400" />, desc: 'Face recognition to prevent proxy and duplicate voting.' },
                    { title: 'Anonymous Voting', icon: <Lock className="w-8 h-8 text-purple-400" />, desc: 'Privacy-focused architecture using ZK concepts.' },
                    { title: 'Real-time Results', icon: <CheckCircle className="w-8 h-8 text-amber-400" />, desc: 'Instant auditability and transparent result counting.' },
                ].map((feature, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card flex flex-col items-center text-center hover:scale-105 transition-transform"
                    >
                        <div className="mb-4">{feature.icon}</div>
                        <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                        <p className="text-slate-400">{feature.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default LandingPage;
