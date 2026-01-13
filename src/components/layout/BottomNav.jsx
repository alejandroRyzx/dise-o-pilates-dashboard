import { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Lottie from 'lottie-react';

import HomeIcon from '../../assets/icons/HOME.svg';
import ReservaIcon from '../../assets/icons/RESERVA.svg';
import PaquetesIcon from '../../assets/icons/PAQUETES.svg';
import UsuarioIcon from '../../assets/icons/USUARIO.svg';
import QrIcon from '../../assets/icons/material-symbols_qr-code.svg';
import HomeAnimation from '../../assets/animations/home_active.json';


const NavItem = ({ path, label, iconSrc, animationData, isActive }) => {
    const lottieRef = useRef();

    // Replay animation on click if active
    const handleClick = () => {
        if (animationData && lottieRef.current) {
            lottieRef.current.stop();
            lottieRef.current.play();
        }
    };

    return (
        <Link 
        to={path} 
        onClick={handleClick}
        className={`flex flex-col items-center justify-center w-full gap-1 py-1 transition-all duration-200 group hover:opacity-100`}
        >
        {animationData ? (
            <div className={`w-[24px] h-[24px] flex items-center justify-center transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-60'}`}>
                <Lottie 
                    lottieRef={lottieRef} 
                    animationData={animationData} 
                    loop={false} 
                    autoplay={true} 
                    className="w-full h-full scale-[2.5]"
                    style={{ filter: 'brightness(0) invert(1)' }} 
                />
            </div>
        ) : (
            <div className="w-6 h-6 flex items-center justify-center">
                <img 
                    src={iconSrc} 
                    alt={label} 
                    className={`w-full h-full object-contain transition-all duration-200 ${isActive ? 'opacity-100' : 'opacity-60'}`} 
                    style={{ filter: 'brightness(0) invert(1)' }}
                />
            </div>
        )}
        <span className={`uppercase tracking-wider text-[12px] font-medium whitespace-nowrap transition-colors duration-200 ${isActive ? 'text-white' : 'text-white/60'}`}>{label}</span>
        </Link>
    );
};

const BottomNav = ({ onQrClick }) => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav 
      className="pb-[env(safe-area-inset-bottom)] bg-[#477C91] border-t border-[#477C91] w-full z-30 shadow-[0_-5px_20px_rgba(0,0,0,0.03)] box-content shrink-0"
      style={{ minHeight: 'clamp(60px, 15vw, 65px)' }}
    >
      
      {/* Auto Layout Container - Responsive Width */}
      <div 
        className="flex items-end justify-between max-w-[428px] mx-auto h-full relative"
        style={{ padding: '0 clamp(12px, 3vw, 16px)' }}
      >
        
        <div 
          className="flex"
          style={{ 
            gap: 'clamp(28px, 7vw, 35px)',
            paddingLeft: 'clamp(12px, 3vw, 16px)'
          }}
        >
            <NavItem path="/" label="Inicio" iconSrc={HomeIcon} animationData={HomeAnimation} isActive={isActive('/')} />
            <NavItem path="/reservas" label="Reservar" iconSrc={ReservaIcon} isActive={isActive('/reservas')} />
        </div>

        {/* Center QR Button Container */}
        <div 
          className="relative flex flex-col justify-end items-center pointer-events-none bg-transparent"
          style={{
            top: 'clamp(-20px, -5vw, -24px)',
            width: 'clamp(56px, 14vw, 64px)'
          }}
        >
            <button 
                onClick={onQrClick}
                className="bg-[#2F4156] rounded-full flex items-center justify-center text-white shadow-lg transform transition-transform active:scale-95 pointer-events-auto"
                style={{
                  width: 'clamp(56px, 14vw, 64px)',
                  height: 'clamp(56px, 14vw, 64px)'
                }}
                aria-label="Abrir QR"
            >
                <img 
                  src={QrIcon} 
                  alt="QR" 
                  style={{
                    width: 'clamp(28px, 7vw, 32px)',
                    height: 'clamp(28px, 7vw, 32px)'
                  }}
                /> 
            </button>
        </div>

        <div 
          className="flex"
          style={{ gap: 'clamp(12px, 3vw, 16px)' }}
        >
            <NavItem path="/paquetes" label="Paquetes" iconSrc={PaquetesIcon} isActive={isActive('/paquetes')} />
            <NavItem path="/mi-cuenta" label="Mi Cuenta" iconSrc={UsuarioIcon} isActive={isActive('/mi-cuenta')} />
        </div>

      </div>
    </nav>
  );
};

export default BottomNav;
