import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Typography from '../components/ui/Typography';
import StaggeredList from '../components/animatedComponents/StaggeredList';
import InformacionPersonalIcon from '../assets/icons/informacionpersonal.svg';
import ReservasActivasIcon from '../assets/icons/reserva_activas.svg';
import PaquetesActivosIcon from '../assets/icons/paquetes_activos.svg';
import MisComprasIcon from '../assets/icons/mis_compras.svg';
import AyudaIcon from '../assets/icons/ayuda.svg';

// SVG Icons
const EnvelopeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ClockIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
    <path d="M8 14h.01" />
    <path d="M12 14h.01" />
    <path d="M16 14h.01" />
    <path d="M8 18h.01" />
    <path d="M12 18h.01" />
    <path d="M16 18h.01" />
  </svg>
);

const FolderIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  </svg>
);

const CardIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <line x1="2" x2="22" y1="10" y2="10" />
  </svg>
);

const HelpIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
);

const LogoutIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" x2="9" y1="12" y2="12" />
    </svg>
);

const ChevronRight = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 18 6-6-6-6" />
    </svg>
);

const UserIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
    </svg>
);

const CameraIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
        <circle cx="12" cy="13" r="3" />
    </svg>
);


const MenuRow = ({ icon, label, onClick, iconSize = 20 }) => (
    <div 
        onClick={onClick}
        className="flex items-center justify-between py-4 border-b border-gray-400 cursor-pointer hover:bg-black/5 transition-colors px-2"
    >
        <div className="flex items-center gap-3">
            <div className="text-[#2F4156] flex items-center justify-center" style={{ width: `${iconSize}px`, height: `${iconSize}px` }}>
                {typeof icon === 'string' ? (
                    <img src={icon} alt="" style={{ width: `${iconSize}px`, height: `${iconSize}px` }} />
                ) : (
                    React.createElement(icon)
                )}
            </div>
            <span className="text-[#2F4156] text-[14px] font-normal">{label}</span>
        </div>
        <div className="text-gray-400">
            <ChevronRight />
        </div>
    </div>
);

const MiCuenta = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear all auth related items
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    
    // Redirect to login
    navigate('/login');
  };

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className={`h-full bg-[#CBE4EE] overflow-y-auto smooth-scroll transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Header */}
      <div className="responsive-container pt-0 pb-4 md:pt-6 md:pb-8" style={{ marginTop: '-4px' }}>
        <Typography variant="h1" className="text-[#2F4156] text-[24px] font-bold mb-0">
          Mi cuenta
        </Typography>
      </div>

      {/* Content Sheet */}
      <div className="bg-[#F5F2EF] rounded-t-[35px] responsive-container relative min-h-[calc(100%-80px)]">
        
        {/* Profile Image (Overlapping) */}
        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
            <div className="relative">
                <div className="w-24 h-24 rounded-full border-[6px] border-[#F5F2EF] overflow-hidden shadow-sm bg-gray-200">
                    <img 
                        src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200" 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                    />
                </div>
                {/* Camera Icon */}
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#4CAF50] rounded-full flex items-center justify-center shadow-md hover:bg-[#45a049] transition-colors touch-button">
                    <CameraIcon />
                </button>
            </div>
        </div>

        <StaggeredList className="pb-8 pt-14" delay={0.1}>
            
            {/* Profile Info */}
            <div className="flex flex-col items-center mb-6">
                <h2 className="text-[#2F4156] text-[24px] font-bold mb-1">Carolina</h2>
                <span className="text-gray-500 text-[12px] font-normal mb-1">ID: 78976548</span>
                <div className="flex items-center gap-1 text-gray-500">
                    <EnvelopeIcon />
                    <span className="text-[12px] font-normal">carolina@gmail.com</span>
                </div>
            </div>

            {/* Stats Card */}
            <div className="bg-[#CBE4EE] rounded-[20px] p-4 flex justify-between mb-6 shadow-sm">
                <div className="flex-1 flex flex-col items-center border-r border-[#2F4156]/30">
                    <span className="text-[#2F4156] text-[20px] font-bold">1</span>
                    <span className="text-[#2F4156] text-[12px] font-medium text-center leading-tight">Paquetes<br/>activos</span>
                </div>
                <div className="flex-1 flex flex-col items-center border-r border-[#2F4156]/30">
                    <span className="text-[#2F4156] text-[20px] font-bold">5</span>
                    <span className="text-[#2F4156] text-[12px] font-medium text-center leading-tight">Reservas<br/>disponibles</span>
                </div>
                <div className="flex-1 flex flex-col items-center">
                    <span className="text-[#2F4156] text-[20px] font-bold">24</span>
                    <span className="text-[#2F4156] text-[12px] font-medium text-center leading-tight">Puntos<br/>acumulados</span>
                </div>
            </div>

            {/* History Button */}
            <button className="w-full bg-white rounded-[15px] py-3 flex items-center justify-center gap-2 shadow-sm mb-8 hover:bg-gray-50 active:scale-95 transition-all">
                <div className="text-[#2F4156]">
                    <ClockIcon />
                </div>
                <span className="text-[#2F4156] text-[14px] font-medium">Historial de clases</span>
            </button>

            {/* Menu Options */}
            <div className="bg-transparent mb-8 border-t border-gray-400">
                <MenuRow icon={InformacionPersonalIcon} label="Información personal" />
                <MenuRow icon={ReservasActivasIcon} label="Reservas activas" />
                <MenuRow icon={PaquetesActivosIcon} label="Paquetes activos" />
                <MenuRow icon={MisComprasIcon} label="Mis compras" iconSize={24} />
                <MenuRow icon={AyudaIcon} label="Ayuda" iconSize={24} />
            </div>

            {/* Logout Button */}
            {/* Logout Button */}
            <button 
                onClick={handleLogout}
                className="w-full bg-white rounded-[15px] py-3 flex items-center justify-center gap-2 shadow-sm mb-4 hover:bg-gray-50 active:scale-95 transition-all text-[#597C8E]"
            >
                <div className="rotate-180">
                    <LogoutIcon />
                </div>
                <span className="text-[#597C8E] text-[14px] font-medium">Cerrar sesión</span>
            </button>

        </StaggeredList>
      </div>
    </div>
  );
};

export default MiCuenta;
