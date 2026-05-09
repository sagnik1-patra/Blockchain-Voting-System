import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWeb3 } from '../context/Web3Context';
import { motion } from 'framer-motion';
import { Wallet, Vote, Shield, AlertTriangle } from 'lucide-react';
import api from '../utils/api';

const Dashboard = () => {
    const { user } = useAuth();
    const { account, connectWallet } = useWeb3();
    const [elections, setElections] = useState([]);

    useEffect(() => {
        const fetchElections = async () => {
            try {
                // In a real app, fetch from API. For now, mock some data.
                setElections([
                    { id: 1, title: 'University President Election 2026', status: 'Active', end: '2026-05-15' },
                    { id: 2, title: 'Departmental Head Election', status: 'Upcoming', end: '2026-06-01' }
                ]);
            } catch (err) {
                console.error(err);
            }
        };
        fetchElections();
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-bold gradient-text">Voter Dashboard</h1>
                    <p className="text-slate-400 mt-2">Welcome back, {user?.fullName}</p>
                </div>
                {!account ? (
                    <button onClick={connectWallet} className="btn-primary flex items-center gap-2">
                        <Wallet className="w-5 h-5" />
                        Connect MetaMask
                    </button>
                ) : (
                    <div className="glass px-4 py-2 rounded-lg border-blue-500/30 flex items-center gap-3">
                        <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-mono text-slate-300">
                            {account.substring(0, 6)}...{account.substring(account.length - 4)}
                        </span>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Status Cards */}
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="glass-card bg-blue-500/5 border-blue-500/20">
                        <Vote className="w-10 h-10 text-blue-400 mb-4" />
                        <h3 className="text-xl font-bold mb-1">Active Elections</h3>
                        <p className="text-3xl font-bold">{elections.filter(e => e.status === 'Active').length}</p>
                    </div>
                    <div className="glass-card bg-emerald-500/5 border-emerald-500/20">
                        <Shield className="w-10 h-10 text-emerald-400 mb-4" />
                        <h3 className="text-xl font-bold mb-1">Verification Status</h3>
                        <p className="text-emerald-400 font-bold">Identity Verified</p>
                    </div>
                </div>

                {/* Account Details */}
                <div className="glass-card">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <Shield className="w-5 h-5 text-blue-400" />
                        Security Profile
                    </h3>
                    <div className="space-y-4">
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-400">Aadhaar:</span>
                            <span>{user?.aadhaarNumber ? `XXXX-XXXX-${user.aadhaarNumber.slice(-4)}` : 'N/A'}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-400">Face Scan:</span>
                            <span className="text-emerald-400">Active</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-slate-400">Role:</span>
                            <span className="capitalize">{user?.role}</span>
                        </div>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-bold mt-16 mb-8">Ongoing Elections</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {elections.map((election) => (
                    <motion.div 
                        key={election.id}
                        whileHover={{ y: -5 }}
                        className="glass-card hover:border-blue-500/50 transition-colors cursor-pointer"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                election.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-500/20 text-slate-400'
                            }`}>
                                {election.status}
                            </span>
                            <span className="text-xs text-slate-500">Ends: {election.end}</span>
                        </div>
                        <h3 className="text-xl font-bold mb-4">{election.title}</h3>
                        <Link 
                            to={`/vote/${election.id}`}
                            disabled={election.status !== 'Active' || !account}
                            className={`block w-full py-2 rounded-lg font-bold transition-all text-center ${
                                election.status === 'Active' && account 
                                ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                                : 'bg-slate-700 text-slate-500 cursor-not-allowed pointer-events-none'
                            }`}
                        >
                            {election.status === 'Active' ? (account ? 'Enter Voting Booth' : 'Connect Wallet to Vote') : 'Election Closed'}
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
