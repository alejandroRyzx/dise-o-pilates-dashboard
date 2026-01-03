import { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';

const DetalleReserva = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Obtener datos del estado de navegación o usar fallback
  const passedReservation = location.state?.reservation;
  
  const reservation = {
    title: passedReservation?.title || 'Full Body',
    date: passedReservation?.date || 'Miércoles, 15 de mayo, 2026',
    time: passedReservation?.time || 'De 9:00am a 10:00am',
    space: passedReservation?.space || 3,
  };

  return (
    <div className={`flex flex-col h-full bg-[#CBE4EE] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Header Area - Blue Background */}
      <div className="relative px-6 pt-6 pb-12 bg-[#CBE4EE] min-h-[30vh] flex flex-col">
        {/* Top Controls */}
        <div className="flex items-center justify-between mb-8">
            {/* Clock/Status placeholder area if needed, otherwise empty to balance flex */}
            <div className="w-10"></div> 
            
            {/* Close Button */}
            <button 
                onClick={() => navigate(-1)}
                className="w-10 h-10 flex items-center justify-end rounded-full hover:bg-black/5 transition-colors"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>

        {/* Big Title */}
        <div className="flex-1 flex items-center justify-center pb-8">
            <h1 className="text-[#2F4156] text-[24px] font-bold text-center">
                Detalle de reserva
            </h1>
        </div>
      </div>

      {/* Content Sheet - Beige Background */}
      <div className="flex-1 bg-[#F5F2EF] rounded-t-[35px] px-6 relative -mt-6 pt-8 flex flex-col items-center">
        
        {/* White Info Card */}
        <div className="bg-white rounded-[25px] p-6 w-full shadow-sm mb-8 relative -top-16">
            <div className="mb-6">
                <span className="text-[#9CA3AF] text-[12px] font-medium mb-1 block">Clase</span>
                <h2 className="text-[#1F2937] text-[20px] font-bold mb-4">{reservation.title}</h2>
                
                <div className="flex items-center gap-3 mb-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                    <span className="text-[#374151] text-[14px] font-normal">{reservation.date}</span>
                </div>

                <div className="flex items-center gap-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    <span className="text-[#374151] text-[14px] font-normal">{reservation.time}</span>
                </div>
            </div>

            {/* Space Box */}
            <div className="w-full border border-gray-200 rounded-[15px] py-4 flex items-center justify-center">
                <span className="text-[#1F2937] text-[14px] font-bold uppercase tracking-wide">
                    ESPACIO: {reservation.space}
                </span>
            </div>
        </div>

        {/* Cancellation Policy */}
        <div className="text-center max-w-xs mt-auto pb-12">
            <h3 className="text-[#1F2937] text-[12px] font-bold mb-1">Política de cancelaciones:</h3>
            <p className="text-[#4B5563] text-[12px] font-normal leading-relaxed">
                Recuerda que puedes cancelar tu clase hasta con 10 horas de anticipación.
            </p>
        </div>

      </div>
    </div>
  );
};

export default DetalleReserva;
