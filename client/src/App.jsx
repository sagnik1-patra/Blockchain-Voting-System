import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Web3Provider } from './context/Web3Context';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import VotingBooth from './pages/VotingBooth';
import LiveResults from './pages/LiveResults';
import AdminPanel from './pages/AdminPanel';
import BlockchainExplorer from './pages/BlockchainExplorer';
import ZkSimulation from './pages/ZkSimulation';
import Navbar from './components/Navbar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    return children;
};

function App() {
    return (
        <AuthProvider>
            <Web3Provider>
                <Router>
                    <div className="min-h-screen text-slate-100 pb-20">
                        <Navbar />
                        <Routes>
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/explorer" element={<BlockchainExplorer />} />
                            <Route path="/results" element={<LiveResults />} />
                            <Route path="/zk-simulation" element={<ZkSimulation />} />
                            <Route 
                                path="/dashboard" 
                                element={
                                    <ProtectedRoute>
                                        <Dashboard />
                                    </ProtectedRoute>
                                } 
                            />
                            <Route 
                                path="/vote/:id" 
                                element={
                                    <ProtectedRoute>
                                        <VotingBooth />
                                    </ProtectedRoute>
                                } 
                            />
                            <Route 
                                path="/admin" 
                                element={
                                    <ProtectedRoute>
                                        <AdminPanel />
                                    </ProtectedRoute>
                                } 
                            />
                        </Routes>
                        <ToastContainer position="bottom-right" theme="dark" />
                    </div>
                </Router>
            </Web3Provider>
        </AuthProvider>
    );
}

export default App;
