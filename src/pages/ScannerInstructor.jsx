import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Typography from '../components/ui/Typography';
import jsQR from 'jsqr';

const ScannerInstructor = () => {
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [hasPermission, setHasPermission] = useState(null);
    const [isLeaving, setIsLeaving] = useState(false);
    const isScanningRef = useRef(true); 
    const isNavigatingRef = useRef(false);

    useEffect(() => {
        let animationFrameId;
        let stream;

        const startCamera = async () => {
            try {
                // Fix: replaced '理想' with 'ideal'
                stream = await navigator.mediaDevices.getUserMedia({ 
                    video: { 
                        facingMode: 'environment',
                        width: { ideal: 1280 },
                        height: { ideal: 720 }
                    } 
                });
                
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.setAttribute("playsinline", true); // required to tell iOS safari we don't want fullscreen
                    videoRef.current.play();
                    requestAnimationFrame(tick);
                }
                setHasPermission(true);
            } catch (err) {
                console.error("Error accessing camera:", err);
                setHasPermission(false);
            }
        };

        let frameCount = 0;
        const tick = () => {
            if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA && isScanningRef.current) {
                frameCount++;
                
                if (frameCount % 4 === 0) {
                    const canvas = canvasRef.current;
                    const video = videoRef.current;
                    
                    if (canvas) {
                        const context = canvas.getContext('2d', { willReadFrequently: true });
                        canvas.height = 300; 
                        canvas.width = 400;
                        context.drawImage(video, 0, 0, canvas.width, canvas.height);
                        
                        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
                        const code = jsQR(imageData.data, imageData.width, imageData.height, {
                            inversionAttempts: "dontInvert",
                        });

                        if (code && !isNavigatingRef.current) {
                            isNavigatingRef.current = true;
                            isScanningRef.current = false;
                            
                            const qrData = code.data.toLowerCase().trim();
                            let navigationState = { showIngressModal: true, fromScanner: true };
                            
                            // Check for "Disabled" states (Pink Banner)
                            if (qrData.includes('disable') || qrData.includes('disabled') || qrData.includes('deshabilitado')) {
                                navigationState.status = 'not_enabled';
                            } 
                            // Check for "Invalid" states (Red Modal)
                            else if (qrData.includes('invalid') || qrData.includes('invalided') || qrData.includes('invalido') || qrData.includes('no valido')) {
                                navigationState.isInvalid = true;
                            } 
                            // Success state
                            else {
                                navigationState.status = 'enabled';
                            }

                            // Fade out just before navigating
                            setTimeout(() => {
                                setIsLeaving(true);
                            }, 700);
                            
                            // Navigate after exactly 1 second
                            setTimeout(() => {
                                navigate('/', { state: navigationState });
                            }, 1000); 
                            return;
                        }
                    }
                }
            }
            if (isScanningRef.current) {
                animationFrameId = requestAnimationFrame(tick);
            }
        };

        startCamera();

        return () => {
            cancelAnimationFrame(animationFrameId);
            if (stream) {
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [navigate]);

    return (
        <div className={`flex flex-col h-full bg-black text-white relative overflow-hidden transition-opacity duration-300 ${isLeaving ? 'opacity-0' : 'opacity-100'}`}>
            <canvas ref={canvasRef} className="hidden" />
            
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 z-20 px-6 pt-12 pb-6 bg-transparent">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-2 bg-white/10 rounded-full backdrop-blur-md pointer-events-auto">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m15 18-6-6 6-6"></path>
                        </svg>
                    </button>
                    <Typography variant="h2" className="text-white text-[18px] font-bold">
                        Lectura codigo
                    </Typography>
                </div>
            </div>

            {/* Camera Preview */}
            <div className="flex-1 relative flex items-center justify-center">
                {hasPermission === true ? (
                    <video 
                        ref={videoRef} 
                        playsInline 
                        muted
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                ) : hasPermission === false ? (
                    <div className="flex flex-col items-center px-10 text-center">
                        <div className="w-20 h-20 bg-red-500/20 rounded-full flex items-center justify-center mb-6">
                            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M1 1l22 22M16.5 16.5A8 8 0 0 0 16 2.5a8 8 0 0 0-13.5 13.5M10.5 10.5L13.5 13.5"></path>
                            </svg>
                        </div>
                        <Typography variant="h3" className="text-white mb-2">Permiso denegado</Typography>
                        <Typography variant="body1" className="text-gray-400 text-[14px]">
                            Necesitamos acceso a la cámara para detectar el QR.
                        </Typography>
                    </div>
                ) : (
                    <div className="animate-pulse flex flex-col items-center">
                        <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                    </div>
                )}

                {/* Scanner Overlay */}
                <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-center">
                    <div className="w-full bg-black/50 flex-1"></div>
                    <div className="flex w-full">
                        <div className="flex-1 bg-black/50"></div>
                        <div className="w-[260px] h-[260px] relative">
                            {/* Corner borders */}
                            <div className="absolute top-0 left-0 w-10 h-10 border-t-[4px] border-l-[4px] border-white rounded-tl-lg"></div>
                            <div className="absolute top-0 right-0 w-10 h-10 border-t-[4px] border-r-[4px] border-white rounded-tr-lg"></div>
                            <div className="absolute bottom-0 left-0 w-10 h-10 border-b-[4px] border-l-[4px] border-white rounded-bl-lg"></div>
                            <div className="absolute bottom-0 right-0 w-10 h-10 border-b-[4px] border-r-[4px] border-white rounded-br-lg"></div>
                            
                            {/* Scanning Animation */}
                            <div className="absolute left-0 right-0 h-[2px] bg-[#A1CFE1] shadow-[0_0_15px_#A1CFE1] animate-scan"></div>
                        </div>
                        <div className="flex-1 bg-black/50"></div>
                    </div>
                    <div className="w-full bg-black/50 flex-1 flex flex-col items-center pt-10">
                        <Typography variant="body1" className="text-white/80 text-[14px]">
                            Encuadra el código QR para escanear
                        </Typography>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes scan {
                    0% { top: 5%; }
                    100% { top: 95%; }
                }
                .animate-scan {
                    animation: scan 2s ease-in-out infinite alternate;
                }
            `}</style>
        </div>
    );
};

export default ScannerInstructor;
