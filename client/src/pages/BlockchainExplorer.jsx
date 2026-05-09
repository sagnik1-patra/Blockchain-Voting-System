import React from 'react';
import { motion } from 'framer-motion';
import { Database, Search, Cpu, Box, ArrowRight } from 'lucide-react';

const BlockchainExplorer = () => {
    // Mock blockchain data
    const blocks = [
        { height: 1420582, hash: '0x8f2a...3d41', time: '2 mins ago', txs: 1 },
        { height: 1420581, hash: '0x4b1c...e9f2', time: '5 mins ago', txs: 3 },
        { height: 1420580, hash: '0x7e9a...a1b2', time: '8 mins ago', txs: 0 }
    ];

    const transactions = [
        { hash: '0x9d2e...f1a2', type: 'CastVote', from: '0x5a1...f2e', to: '0xVotingContract', time: '2 mins ago' },
        { hash: '0x1b4c...e8d9', type: 'RegisterVoter', from: '0xAdmin', to: '0xVotingContract', time: '12 mins ago' },
        { hash: '0x7f3a...b4c5', type: 'AddCandidate', from: '0xAdmin', to: '0xVotingContract', time: '1 hour ago' }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-bold gradient-text">Blockchain Explorer</h1>
                    <p className="text-slate-400 mt-2">Public ledger for transparency and auditability</p>
                </div>
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                    <input 
                        type="text" 
                        placeholder="Search Tx Hash, Address, or Block" 
                        className="input-field w-full pl-10"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Recent Blocks */}
                <div className="glass-card">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Box className="text-blue-400" />
                        Latest Blocks
                    </h3>
                    <div className="space-y-4">
                        {blocks.map((block, i) => (
                            <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-blue-500/30 transition-all cursor-pointer">
                                <div className="bg-blue-500/20 p-3 rounded-lg">
                                    <Cpu className="w-6 h-6 text-blue-400" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-blue-400 font-bold">{block.height}</p>
                                    <p className="text-xs text-slate-500">{block.time}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm font-mono text-slate-300">{block.hash}</p>
                                    <p className="text-xs text-slate-500">{block.txs} Transactions</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-2 text-slate-400 text-sm font-bold hover:text-white transition-colors">
                        View All Blocks
                    </button>
                </div>

                {/* Recent Transactions */}
                <div className="glass-card">
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <Database className="text-emerald-400" />
                        Latest Transactions
                    </h3>
                    <div className="space-y-4">
                        {transactions.map((tx, i) => (
                            <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/5 hover:border-emerald-500/30 transition-all cursor-pointer">
                                <div className="bg-emerald-500/20 p-3 rounded-lg">
                                    <ArrowRight className="w-6 h-6 text-emerald-400" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-slate-200 font-bold">{tx.type}</p>
                                    <p className="text-xs text-slate-500 font-mono">{tx.hash}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-slate-400">{tx.time}</p>
                                    <p className="text-xs text-slate-500">From: {tx.from}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-2 text-slate-400 text-sm font-bold hover:text-white transition-colors">
                        View All Transactions
                    </button>
                </div>
            </div>

            <div className="mt-12 glass-card bg-amber-500/5 border-amber-500/20 text-center p-12">
                <h3 className="text-2xl font-bold mb-4">Why Transparency Matters?</h3>
                <p className="text-slate-400 max-w-2xl mx-auto mb-8">
                    By making the voting ledger public, we ensure that every single vote is recorded and cannot be deleted or altered. This eliminates "ghost voting" and ensures that the final tally matches the cryptographic proof of every voter.
                </p>
                <div className="flex justify-center gap-8">
                    <div>
                        <p className="text-3xl font-bold text-amber-400">100%</p>
                        <p className="text-xs uppercase text-slate-500 font-bold">Auditable</p>
                    </div>
                    <div className="w-px h-12 bg-white/10"></div>
                    <div>
                        <p className="text-3xl font-bold text-amber-400">Real-time</p>
                        <p className="text-xs uppercase text-slate-500 font-bold">Verification</p>
                    </div>
                    <div className="w-px h-12 bg-white/10"></div>
                    <div>
                        <p className="text-3xl font-bold text-amber-400">Decentralized</p>
                        <p className="text-xs uppercase text-slate-500 font-bold">Storage</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlockchainExplorer;
