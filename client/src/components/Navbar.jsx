import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Vote, LogOut, LayoutDashboard, Database, Eye, ShieldCheck } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="glass sticky top-0 z-50 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="flex items-center gap-2">
                        <Vote className="w-8 h-8 text-blue-500" />
                        <span className="text-xl font-black tracking-tighter">VOX<span className="text-blue-500">CHAIN</span></span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link to="/explorer" className="text-sm font-bold text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                            <Database className="w-4 h-4" /> Explorer
                        </Link>
                        <Link to="/results" className="text-sm font-bold text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                            <Eye className="w-4 h-4" /> Results
                        </Link>
                        <Link to="/zk-simulation" className="text-sm font-bold text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4" /> Privacy (ZK)
                        </Link>
                    </div>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <>
                                <Link to="/dashboard" className="text-sm font-bold flex items-center gap-2 bg-white/5 px-4 py-2 rounded-lg hover:bg-white/10 transition-all">
                                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                                </Link>
                                <button onClick={handleLogout} className="p-2 text-slate-400 hover:text-red-400 transition-colors">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </>
                        ) : (
                            <Link to="/login" className="btn-primary py-2 px-6">
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
