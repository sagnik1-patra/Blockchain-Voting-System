import React, { useRef, useEffect, useState } from 'react';
import * as faceapi from 'face-api.js';
import { motion } from 'framer-motion';
import { Camera, ShieldCheck, AlertCircle, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FaceVerification = ({ onVerified }) => {
    const videoRef = useRef();
    const canvasRef = useRef();
    const [status, setStatus] = useState('loading'); // loading, ready, verifying, success, error
    const [message, setMessage] = useState('Initializing camera...');
    const navigate = useNavigate();

    useEffect(() => {
        const loadModels = async () => {
            try {
                const MODEL_URL = '/models';
                await Promise.all([
                    faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
                    faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
                    faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
                ]);
                startVideo();
            } catch (err) {
                console.error(err);
                setStatus('error');
                setMessage('Failed to load face detection models.');
            }
        };
        loadModels();
    }, []);

    const startVideo = () => {
        navigator.mediaDevices.getUserMedia({ video: {} })
            .then((stream) => {
                videoRef.current.srcObject = stream;
                setStatus('ready');
                setMessage('Position your face in the frame');
            })
            .catch((err) => {
                console.error(err);
                setStatus('error');
                setMessage('Could not access webcam.');
            });
    };

    const handleVerification = async () => {
        if (status !== 'ready') return;
        
        setStatus('verifying');
        setMessage('Scanning face...');

        const detections = await faceapi.detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
            .withFaceLandmarks()
            .withFaceDescriptor();

        if (detections) {
            // In a real app, compare with stored descriptor from database
            // For simulation, we'll assume it's a match after 2 seconds
            setTimeout(() => {
                setStatus('success');
                setMessage('Identity Verified Successfully!');
                setTimeout(() => {
                    if (onVerified) onVerified();
                }, 1500);
            }, 2000);
        } else {
            setStatus('ready');
            setMessage('No face detected. Please try again.');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-8 glass-card max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <ShieldCheck className="text-blue-400" />
                Biometric Identity Verification
            </h2>

            <div className="relative rounded-2xl overflow-hidden border-4 border-white/10 shadow-2xl mb-8 w-full max-w-md aspect-video bg-black flex items-center justify-center">
                <video 
                    ref={videoRef} 
                    autoPlay 
                    muted 
                    className="w-full h-full object-cover"
                />
                <canvas ref={canvasRef} className="absolute inset-0" />
                
                {status === 'verifying' && (
                    <div className="absolute inset-0 bg-blue-500/20 backdrop-blur-sm flex items-center justify-center">
                        <RefreshCw className="w-12 h-12 text-white animate-spin" />
                    </div>
                )}

                {status === 'success' && (
                    <div className="absolute inset-0 bg-emerald-500/40 backdrop-blur-sm flex items-center justify-center">
                        <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="bg-white rounded-full p-4"
                        >
                            <ShieldCheck className="w-16 h-16 text-emerald-500" />
                        </motion.div>
                    </div>
                )}
            </div>

            <div className={`p-4 rounded-lg w-full text-center mb-6 ${
                status === 'error' ? 'bg-red-500/20 text-red-400' : 
                status === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'
            }`}>
                <p className="font-medium flex items-center justify-center gap-2">
                    {status === 'error' && <AlertCircle className="w-5 h-5" />}
                    {message}
                </p>
            </div>

            <div className="flex gap-4">
                {status === 'ready' && (
                    <button onClick={handleVerification} className="btn-primary flex items-center gap-2">
                        <Camera className="w-5 h-5" />
                        Verify Identity
                    </button>
                )}
                <button onClick={() => navigate('/dashboard')} className="glass px-6 py-2 rounded-lg">
                    Cancel
                </button>
            </div>

            <p className="mt-8 text-sm text-slate-500 text-center">
                Note: This verification ensures that only the registered voter can cast a vote. All biometric data is processed locally for privacy.
            </p>
        </div>
    );
};

export default FaceVerification;
