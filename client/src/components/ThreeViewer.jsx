import { Suspense, useRef, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, useGLTF, Stage, PresentationControls } from '@react-three/drei';

const Model = ({ url, onReady }) => {
    const { scene } = useGLTF(url);
    
    useEffect(() => {
        if (scene) onReady();
    }, [scene, onReady]);

    return <primitive object={scene} />;
};

const CameraReporter = ({ onUpdate }) => {
    const { camera } = useThree();
    
    useEffect(() => {
        const interval = setInterval(() => {
            onUpdate({
                position: camera.position,
                rotation: camera.rotation,
                zoom: camera.zoom
            });
        }, 1000); // Update parent state every second
        return () => clearInterval(interval);
    }, [camera, onUpdate]);

    return null;
};

const ThreeViewer = ({ modelUrl, cameraState, onCameraUpdate }) => {
    if (!modelUrl) return null;

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const fullUrl = modelUrl.startsWith('http') ? modelUrl : `${API_URL}${modelUrl}`;

    return (
        <Canvas dpr={[1, 2]} camera={{ position: [cameraState?.position?.x || 0, cameraState?.position?.y || 0, cameraState?.position?.z || 5], fov: 45 }}>
            <color attach="background" args={['#050505']} />
            <Suspense fallback={null}>
                <Stage environment="city" intensity={0.6} contactShadow={false}>
                    <Model url={fullUrl} onReady={() => console.log('Model Loaded')} />
                </Stage>
                <CameraReporter onUpdate={onCameraUpdate} />
            </Suspense>
            <OrbitControls makeDefault />
        </Canvas>
    );
};

export default ThreeViewer;
