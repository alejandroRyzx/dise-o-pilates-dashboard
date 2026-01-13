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

const AnimatedCheck = () => {
  return (
    <div className="w-48 h-48 flex items-center justify-center mb-8 animate-scaleIn">
      <Lottie 
        animationData={CheckAnimation}
        loop={false}
        autoplay={true}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

const ReservaConfirmada = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showConfetti, setShowConfetti] = useState(true); // Inicia en true
  const navigate = useNavigate();
  const location = useLocation();
  
  const { classData, space } = location.state || {};

  useEffect(() => {
    setIsLoaded(true);
    // El confeti se muestra desde el inicio y no se detiene automáticamente

    // Change theme color for notch/status bar (Top)
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    const originalThemeColor = metaThemeColor ? metaThemeColor.getAttribute('content') : '#477C91';
    
    // Save original html and body background
    const originalBodyBg = document.body.style.backgroundColor;
    const originalHtmlBg = document.documentElement.style.backgroundColor;

    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', '#4FF08D');
    }
    // Set bottom areas to beige
    document.body.style.backgroundColor = '#F3EEEB';
    document.documentElement.style.backgroundColor = '#F3EEEB';

    return () => {
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', originalThemeColor);
        }
        document.body.style.backgroundColor = originalBodyBg;
        document.documentElement.style.backgroundColor = originalHtmlBg;
    };
  }, []);

  if (!classData) {
    // Si no hay datos, redirigir a reservas
    navigate('/reservas');
    return null;
  }

  const handleContinue = () => {
    // Detener confeti antes de navegar
    setShowConfetti(false);
    // Pequeño delay para que se note que el confeti se detiene
    setTimeout(() => {
      navigate('/reservas');
    }, 300);
  };

  return (
    <div 
      className={`flex flex-col h-full bg-[#4FF08D] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      style={{
        paddingTop: 'env(safe-area-inset-top)'
      }}
    >
      
      {/* Confetti */}
      {showConfetti && <Confetti />}
      
      {/* Content - All on Green Background */}
      <div className="flex-1 flex flex-col items-center overflow-y-auto min-h-0">
        
        {/* Animated Check Icon */}
        <div className="w-20 h-20 flex items-center justify-center mb-6 animate-scaleIn relative z-10 mt-20 bg-[#FF6584] rounded-full shadow-md shrink-0">
          <svg 
            width="48" 
            height="48" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="white" 
            strokeWidth="4" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <polyline 
                points="20 6 9 17 4 12" 
            />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-[#2F4156] text-[24px] font-bold text-center mb-8 px-6">
          ¡Reserva confirmada!
        </h1>
        
        {/* Beige Container - Full Width, Rounded Top, Extends to Bottom */}
        <div className="bg-[#F3EEEB] rounded-t-[35px] w-full flex-1 px-6 pt-6 pb-8 mt-10">
          
          {/* Class Details Card */}
          <div className="bg-white rounded-[25px] p-6 mb-4 shadow-sm max-w-md mx-auto">
            <span className="text-[#9CA3AF] text-[12px] font-medium uppercase mb-2 block">CLASE</span>
            
            <h2 className="text-[#2F4156] text-[22px] font-bold mb-4">
              {classData.title}
            </h2>

            <div className="space-y-3 mb-4">
              {/* Date */}
              <div className="flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2F4156" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <span className="text-[#2F4156] text-[14px] font-normal">Miércoles, 13 de mayo</span>
              </div>

              {/* Time */}
              <div className="flex items-center gap-3">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2F4156" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span className="text-[#2F4156] text-[14px] font-normal">De 9:00am a 10:00am</span>
              </div>
            </div>

            {/* Space Badge */}
            <div className="flex justify-end">
              <span className="text-[#2F4156] text-[14px] font-bold">ESPACIO: {space}</span>
            </div>
          </div>

          {/* Policy Text - No Card */}
          <div className="mb-4 max-w-md mx-auto mt-14">
            <h3 className="text-[#2F4156] text-[14px] font-bold mb-2 text-center" style={{ lineHeight: '20px' }}>Política de cancelaciones:</h3>
            <p className="text-[#2F4156] text-[14px] font-normal text-center" style={{ lineHeight: '20px' }}>
              Recuerda que puedes cancelar tu clase<br />hasta con 10 horas de anticipación.
            </p>
          </div>

          {/* Continue Button */}
          <Button 
            onClick={handleContinue}
            className="w-full max-w-md mx-auto h-[50px] rounded-full bg-[#2F4156] hover:bg-[#1F2D3D] mt-8"
          >
            Continuar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReservaConfirmada;
