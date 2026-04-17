import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MousePointer2, ZoomIn, RotateCcw } from 'lucide-react';

const Landing = () => {
    const navigate = useNavigate();
    const { token } = useAuth();

    return (
        <div className="hero">
            <h1>Beyond the Screen</h1>
            <p>Elevate your 3D workflow. Upload, manipulate, and save your .glb models with a premium, cloud-synced environment.</p>
            <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => navigate(token ? '/dashboard' : '/register')} style={{ padding: '1rem 2rem', fontSize: '1.2rem' }}>
                    {token ? 'Go to Workspace' : 'Get Started for Free'}
                </button>
            </div>
            
            <div style={{ marginTop: '4rem', display: 'flex', gap: '3rem', opacity: 0.8 }}>
                <div style={{ textAlign: 'center' }}>
                    <MousePointer2 style={{ marginBottom: '1rem' }} />
                    <h4>Rotate & Pan</h4>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <ZoomIn style={{ marginBottom: '1rem' }} />
                    <h4>Precision Zoom</h4>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <RotateCcw style={{ marginBottom: '1rem' }} />
                    <h4>State Persistence</h4>
                </div>
            </div>
        </div>
    );
};

export default Landing;
