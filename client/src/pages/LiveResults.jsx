import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Trophy, Users, Clock, ArrowUpRight } from 'lucide-react';

const LiveResults = () => {
    // Mock data for the chart
    const data = [
        { name: 'Alex Johnson', votes: 4230, color: '#3b82f6' },
        { name: 'Sarah Williams', votes: 3890, color: '#10b981' },
        { name: 'David Chen', votes: 2450, color: '#f59e0b' },
        { name: 'Others', votes: 1200, color: '#6366f1' }
    ];

    const totalVotes = data.reduce((acc, curr) => acc + curr.votes, 0);

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="mb-12">
                <h1 className="text-4xl font-bold gradient-text">Live Election Results</h1>
                <p className="text-slate-400 mt-2">Real-time audit of the blockchain voting ledger</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
                <div className="lg:col-span-3 glass-card h-[400px]">
                    <h3 className="text-xl font-bold mb-6">Vote Distribution</h3>
                    <ResponsiveContainer width="100%" height="90%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                            <XAxis dataKey="name" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                                cursor={{ fill: '#ffffff05' }}
                            />
                            <Bar dataKey="votes" radius={[4, 4, 0, 0]}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="space-y-6">
                    <div className="glass-card">
                        <Users className="w-8 h-8 text-blue-400 mb-2" />
                        <h3 className="text-slate-400 text-sm font-bold uppercase">Total Participation</h3>
                        <p className="text-3xl font-extrabold">{totalVotes.toLocaleString()}</p>
                        <p className="text-xs text-emerald-400 mt-1">78.4% Turnout</p>
                    </div>
                    <div className="glass-card">
                        <Clock className="w-8 h-8 text-purple-400 mb-2" />
                        <h3 className="text-slate-400 text-sm font-bold uppercase">Time Remaining</h3>
                        <p className="text-3xl font-extrabold">04:12:45</p>
                        <p className="text-xs text-slate-500 mt-1">Election ends May 15</p>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-bold mb-8">Current Ranking</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {data.map((candidate, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card relative overflow-hidden group"
                    >
                        {i === 0 && (
                            <div className="absolute top-0 right-0 p-2">
                                <Trophy className="w-6 h-6 text-amber-400" />
                            </div>
                        )}
                        <div className={`w-2 h-full absolute left-0 top-0`} style={{ backgroundColor: candidate.color }}></div>
                        <h3 className="text-xl font-bold mb-1 ml-2">{candidate.name}</h3>
                        <p className="text-slate-400 text-sm ml-2">{Math.round((candidate.votes / totalVotes) * 100)}% of total votes</p>
                        <div className="mt-4 flex items-end justify-between ml-2">
                            <span className="text-3xl font-black">{candidate.votes.toLocaleString()}</span>
                            <span className="text-slate-500 text-xs font-bold uppercase">Votes</span>
                        </div>
                        <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden ml-2">
                            <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${(candidate.votes / totalVotes) * 100}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="h-full"
                                style={{ backgroundColor: candidate.color }}
                            ></motion.div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default LiveResults;
