import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Users, BarChart2, Settings, ShieldAlert, FileText } from 'lucide-react';

const AdminPanel = () => {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                    <h1 className="text-4xl font-bold gradient-text">Admin Control Center</h1>
                    <p className="text-slate-400 mt-2">Manage elections, candidates, and security</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Create New Election
                </button>
            </div>

            <div className="flex gap-4 mb-12 overflow-x-auto pb-2">
                {[
                    { id: 'overview', icon: <BarChart2 />, label: 'Overview' },
                    { id: 'elections', icon: <FileText />, label: 'Elections' },
                    { id: 'voters', icon: <Users />, label: 'Voters' },
                    { id: 'security', icon: <ShieldAlert />, label: 'Security Logs' },
                    { id: 'settings', icon: <Settings />, label: 'Settings' }
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all whitespace-nowrap ${
                            activeTab === tab.id 
                            ? 'bg-blue-600 text-white shadow-lg' 
                            : 'glass text-slate-400 hover:bg-white/10'
                        }`}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Stats */}
                <div className="glass-card bg-blue-500/5">
                    <h3 className="text-slate-400 text-sm font-bold uppercase mb-2">Total Votes Cast</h3>
                    <p className="text-4xl font-extrabold text-blue-400">12,482</p>
                    <div className="mt-4 flex items-center gap-2 text-emerald-400 text-sm">
                        <BarChart2 className="w-4 h-4" />
                        <span>+12% from last hour</span>
                    </div>
                </div>
                <div className="glass-card bg-purple-500/5">
                    <h3 className="text-slate-400 text-sm font-bold uppercase mb-2">Active Elections</h3>
                    <p className="text-4xl font-extrabold text-purple-400">3</p>
                    <div className="mt-4 text-slate-400 text-sm">
                        Total 156 candidates
                    </div>
                </div>
                <div className="glass-card bg-red-500/5">
                    <h3 className="text-slate-400 text-sm font-bold uppercase mb-2">Security Alerts</h3>
                    <p className="text-4xl font-extrabold text-red-400">0</p>
                    <div className="mt-4 text-emerald-400 text-sm">
                        System secure
                    </div>
                </div>

                {/* Table Section */}
                <div className="lg:col-span-3 glass-card overflow-hidden p-0">
                    <div className="p-6 border-b border-white/10 flex justify-between items-center">
                        <h3 className="text-xl font-bold">Recent Elections</h3>
                        <span className="text-blue-400 text-sm font-bold cursor-pointer hover:underline">View All</span>
                    </div>
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-slate-400 text-sm">
                            <tr>
                                <th className="p-4">Election Name</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Voters</th>
                                <th className="p-4">Created</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {[
                                { name: 'University President 2026', status: 'Active', voters: '4,230', date: 'May 1, 2026' },
                                { name: 'Departmental Head - CS', status: 'Active', voters: '890', date: 'May 5, 2026' },
                                { name: 'Cultural Secretary', status: 'Upcoming', voters: '0', date: 'May 10, 2026' }
                            ].map((row, i) => (
                                <tr key={i} className="hover:bg-white/5 transition-colors">
                                    <td className="p-4 font-bold">{row.name}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                                            row.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-500/20 text-slate-400'
                                        }`}>
                                            {row.status}
                                        </span>
                                    </td>
                                    <td className="p-4">{row.voters}</td>
                                    <td className="p-4 text-slate-400">{row.date}</td>
                                    <td className="p-4">
                                        <button className="text-blue-400 hover:text-blue-300 font-bold text-sm">Edit</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
