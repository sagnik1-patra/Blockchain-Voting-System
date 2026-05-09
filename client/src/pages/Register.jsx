import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { User, Lock, Mail, CreditCard, ShieldCheck } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        aadhaarNumber: '',
        studentId: '',
        role: 'voter'
    });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', formData);
            alert('Registration successful! Please login.');
            navigate('/login');
        } catch (error) {
            alert('Registration failed: ' + (error.response?.data?.message || error.message));
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen py-12 px-4">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card w-full max-w-2xl"
            >
                <h2 className="text-3xl font-bold text-center mb-8 gradient-text">Create Voter Account</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium mb-2">Full Name</label>
                        <div className="relative">
                            <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                            <input 
                                type="text"
                                className="input-field w-full pl-10"
                                placeholder="John Doe"
                                value={formData.fullName}
                                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Email Address</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                            <input 
                                type="email"
                                className="input-field w-full pl-10"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                            <input 
                                type="password"
                                className="input-field w-full pl-10"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Aadhaar Number</label>
                        <div className="relative">
                            <CreditCard className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                            <input 
                                type="text"
                                className="input-field w-full pl-10"
                                placeholder="12-digit number"
                                value={formData.aadhaarNumber}
                                onChange={(e) => setFormData({...formData, aadhaarNumber: e.target.value})}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Student ID (Optional)</label>
                        <div className="relative">
                            <ShieldCheck className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                            <input 
                                type="text"
                                className="input-field w-full pl-10"
                                placeholder="STU12345"
                                value={formData.studentId}
                                onChange={(e) => setFormData({...formData, studentId: e.target.value})}
                            />
                        </div>
                    </div>
                    <div className="md:col-span-2">
                        <button type="submit" className="btn-primary w-full py-4 mt-4 text-lg">
                            Register Now
                        </button>
                    </div>
                </form>
                <p className="mt-6 text-center text-slate-400">
                    Already registered? <Link to="/login" className="text-blue-400 hover:underline">Login here</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;
