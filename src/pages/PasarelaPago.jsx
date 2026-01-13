import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Lottie from 'lottie-react';
import Typography from '../components/ui/Typography';
import Button from '../components/ui/Button';
import CheckAnimation from '../assets/animations/check.json';

const Confetti = () => {
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 2 + Math.random() * 2,
    color: ['#A8E6CF', '#FFD3B6', '#FFAAA5', '#FF8B94', '#CBE4EE'][Math.floor(Math.random() * 5)]
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="absolute w-2 h-2 animate-confettiFallShort"
          style={{
            left: `${piece.left}%`,
            top: '-10px',
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            transform: `rotate(${Math.random() * 360}deg)`
          }}
        />
      ))}
    </div>
  );
};

const PasarelaPago = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [status, setStatus] = useState('processing'); // 'processing' | 'success'

  useEffect(() => {
    // Simulate payment processing time, then switch to success
    const timer = setTimeout(() => {
      setStatus('success');
      
      // Save purchased package
      if (location.state?.packageData) {
          const purchasedPkg = location.state.packageData;
          const existingPackages = JSON.parse(localStorage.getItem('myPackages') || '[]');
          
          // Avoid duplicates if valid same ID? (Optional, but good practice)
          // For now, simpler is better as per user flow request
          existingPackages.push({
              ...purchasedPkg,
              purchaseDate: new Date().toISOString()
          });
          
          localStorage.setItem('myPackages', JSON.stringify(existingPackages));
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleContinue = () => {
    navigate('/');
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col h-full w-full bg-[#A8E6CF] relative animate-in fade-in duration-500">
        <Confetti />
        
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center relative z-10">
          <div className="w-48 h-48 flex items-center justify-center mb-6">
             <Lottie 
               animationData={CheckAnimation}
               loop={false}
               autoplay={true}
               style={{ width: '100%', height: '100%' }}
             />
          </div>

          <Typography variant="h1" className="text-[#2F4156] text-[28px] font-bold mb-4">
            ¡Pago Exitoso!
          </Typography>
          
          <p className="text-[#597C8E] text-[16px] font-medium mb-12 max-w-[250px]">
            Tu paquete ha sido activado correctamente y ya puedes reservar tus clases.
          </p>

          <Button 
            onClick={handleContinue}
            className="w-full max-w-[280px] h-[56px] rounded-[28px] bg-[#2F4156] hover:bg-[#1F2D3D] text-white font-bold shadow-lg shadow-[#2F4156]/20 transition-all active:scale-95"
          >
            Continuar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full bg-white relative">
      {/* Fake Browser Bar for realism */}
      <div className="bg-[#f0f0f0] px-4 py-2 border-b flex items-center justify-between">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        </div>
        <div className="flex items-center gap-1 bg-white px-3 py-1 rounded-md text-[10px] text-gray-500 font-medium">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
          secure-payment.gateway.com
        </div>
        <div />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-6 animate-pulse">
           <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
             <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
             <line x1="1" y1="10" x2="23" y2="10" />
           </svg>
        </div>

        <Typography variant="h2" className="text-[#1F2937] text-[20px] font-bold mb-2">
          Procesando pago...
        </Typography>
        <p className="text-[#6B7280] text-[14px] mb-8">
          Por favor no cierres esta ventana.
        </p>

        {/* Fake Loader */}
        <div className="w-full max-w-[200px] h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-[#2563EB] animate-[loading_2s_ease-in-out_infinite]" style={{ width: '50%' }} />
        </div>
        
        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(200%); }
          }
        `}</style>
      </div>
      
      <div className="bg-gray-50 p-4 flex items-center justify-center gap-4 grayscale opacity-60">
        {/* Fake Card Logs */}
        <div className="text-[10px] font-bold text-gray-400">VISA</div>
        <div className="text-[10px] font-bold text-gray-400">Mastercard</div>
        <div className="text-[10px] font-bold text-gray-400">Amex</div>
      </div>
    </div>
  );
};

export default PasarelaPago;
