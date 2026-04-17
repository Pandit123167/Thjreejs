import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import ThreeViewer from '../components/ThreeViewer';
import { Upload, Save, Maximize2, Move } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const Dashboard = () => {
    const { token } = useAuth();
    const [modelState, setModelState] = useState(null);
    const [currentCamera, setCurrentCamera] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const [message, setMessage] = useState('');

    // Fetch latest state on load
    useEffect(() => {
        const fetchState = async () => {
            try {
                const res = await axios.get(`${API_URL}/api/upload/state`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.data.data) {
                    setModelState(res.data.data);
                }
            } catch (err) {
                console.error("Failed to fetch state", err);
            }
        };
        fetchState();
    }, [token]);

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setIsUploading(true);
        const formData = new FormData();
        formData.append('model', file);

        try {
            const res = await axios.post(`${API_URL}/api/upload`, formData, {
                headers: { 
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            setModelState(res.data.data);
            setMessage('Model uploaded successfully!');
        } catch (err) {
            setMessage(err.response?.data?.message || 'Upload failed');
        } finally {
            setIsUploading(false);
        }
    };

    const saveState = async () => {
        if (!modelState || !currentCamera) return;

        try {
            await axios.put(`${API_URL}/api/upload/state/${modelState._id}`, {
                cameraPosition: currentCamera.position,
                cameraRotation: currentCamera.rotation,
                zoom: currentCamera.zoom
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessage('View state saved!');
            setTimeout(() => setMessage(''), 3000);
        } catch (err) {
            setMessage('Failed to save state');
        }
    };

    const handleCameraUpdate = useCallback((state) => {
        setCurrentCamera(state);
    }, []);

    return (
        <div style={{ height: '100vh', display: 'flex', position: 'relative' }}>
            {/* Sidebar Controls */}
            <div className="glass-card" style={{ 
                position: 'absolute', 
                top: '100px', 
                left: '20px', 
                zIndex: 10, 
                width: '300px',
                padding: '1.5rem'
            }}>
                <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Move size={20} /> Controls
                </h3>
                
                <div style={{ marginBottom: '2rem' }}>
                    <label className="button" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', textAlign: 'center', justifyContent: 'center' }}>
                        <Upload size={18} />
                        {isUploading ? 'Uploading...' : 'Upload .GLB'}
                        <input type="file" accept=".glb" onChange={handleFileUpload} style={{ display: 'none' }} />
                    </label>
                </div>

                {modelState && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <p style={{ color: '#888', fontSize: '0.9rem' }}>Current: {modelState.modelUrl.split('-').pop()}</p>
                        <button onClick={saveState} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', background: '#222', border: '1px solid #444' }}>
                            <Save size={18} /> Save Perspective
                        </button>
                    </div>
                )}

                {message && <p style={{ marginTop: '1rem', color: '#646cff', fontSize: '0.9rem', textAlign: 'center' }}>{message}</p>}
            </div>

            {/* Hint Overlay */}
            <div style={{ position: 'absolute', bottom: '20px', right: '20px', zIndex: 5, color: '#555', pointerEvents: 'none' }}>
                <p>Left Click: Rotate • Right Click: Pan • Scroll: Zoom</p>
            </div>

            {/* 3D Scene */}
            <div style={{ flex: 1, height: '100%' }}>
                {modelState ? (
                    <ThreeViewer 
                        modelUrl={modelState.modelUrl} 
                        cameraState={{ 
                            position: modelState.cameraPosition, 
                            rotation: modelState.cameraRotation, 
                            zoom: modelState.zoom 
                        }} 
                        onCameraUpdate={handleCameraUpdate}
                    />
                ) : (
                    <div className="hero">
                        <Maximize2 size={64} style={{ opacity: 0.1, marginBottom: '1rem' }} />
                        <h2 style={{ opacity: 0.3 }}>Upload a model to start</h2>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
