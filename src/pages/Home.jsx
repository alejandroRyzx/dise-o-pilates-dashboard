import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Typography from '../components/ui/Typography';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import LogoPilates from '../assets/Logo/Logo_pilates.svg';


import ClockArenaIcon from '../assets/icons/clockarena.svg';

// Icono de reloj de arena animado
const HourglassIcon = ({ className }) => (
    <img 
        src={ClockArenaIcon}
        alt="En espera "
        className={`${className} animate-spin-slow`}
    />
);

const Home = () => {
  const navigate = useNavigate();
  
  // Clases simuladas para cruzar datos (misma data que en Reservas.jsx)
// ...
  const classesData = [
      { id: 1, title: 'Full Body', time: '8:00 AM', duration: '50 min' },
      { id: 2, title: 'Full Body', time: '9:00 AM', duration: '50 min' },
      { id: 3, title: 'Full Body', time: '10:00 AM', duration: '50 min' },
      { id: 4, title: 'Full Body', time: '11:00 AM', duration: '50 min' },
  ];

  const [activeReservations, setActiveReservations] = useState([]);
  const [hasPackages, setHasPackages] = useState(false);
  const [userPackages, setUserPackages] = useState([]);

  useEffect(() => {
    // Cargar reservas
    const savedReservations = localStorage.getItem('reservations');
    if (savedReservations) {
      const parsed = JSON.parse(savedReservations);
      const rList = Object.keys(parsed).map(key => {
        const reservation = parsed[key];
        const classInfo = classesData.find(c => c.id === parseInt(key));
        return {
          id: key,
          ...classInfo,
          ...reservation,
          dateLabel: 'Hoy', // Simulación
          monthLabel: 'ENE' // Simulación
        };
      });
      setActiveReservations(rList);
    }

    // Cargar paquetes comprados
    const myPackages = localStorage.getItem('myPackages');
    if (myPackages) {
        const parsedPackages = JSON.parse(myPackages);
        if (parsedPackages.length > 0) {
            setHasPackages(true);
            setUserPackages(parsedPackages);
        }
    }
  }, []);

  const handleCtaClick = (destination) => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    if (!isAuthenticated) {
        navigate('/login');
        return;
    }
    
    // Si intenta reservar sin paquetes, mostrar alerta
    if (destination === '/reservas' && !hasPackages) {
        alert('⚠️ Necesitas comprar un paquete antes de reservar una clase.\n\nPor favor, compra un paquete primero.');
        return;
    }
    
    navigate(destination);
  };

  return (
    <div 
      className="flex flex-col h-full responsive-container pt-1 pb-8 overflow-y-auto smooth-scroll"
      style={{ backgroundColor: '#F5F2EF' }}
    >
      <div className="w-full animate-slide-up-fade">
        {/* Logo Section */}
        <div className="flex justify-center w-full items-end" style={{ marginBottom: 'clamp(40px, 10vw, 60px)', height: 'clamp(180px, 25vh, 230px)' }}>
          <img 
              src={LogoPilates} 
              alt="Wave Pilates Logo" 
              style={{ 
                width: 'min(320px, 85vw)', 
                height: 'auto',
                maxHeight: '100%'
              }}
              className="object-contain block"
              loading="eager"
              decoding="sync"
          />
        </div>

        {/* Próxima Reservación */}
        <Card className="mb-6 p-4 rounded-[20px]">
          <div className="flex justify-between items-baseline mb-4 border-b border-gray-200 pb-2">
            <Typography variant="h3" className="text-pilates-dark text-[10px] font-semibold font-['Roboto'] uppercase tracking-wide">
              PRÓXIMA RESERVACIÓN
            </Typography>
            <Link to="/reservas" className="text-gray-400 text-[14px] font-normal hover:text-pilates-primary transition-colors">
              Ver todas
            </Link>
          </div>
          
          {activeReservations.length > 0 ? (
            <div className="flex flex-col gap-3">
              {activeReservations.map((res) => {
                const isWaitlist = res.status === 'waitlist';
                return (
                  <div 
                      key={res.id}
                      onClick={() => navigate(`/reserva/${res.id}`, { state: { reservation: res } })}
                      className="flex items-center justify-between p-3 bg-[#E5F0F8] rounded-[15px] cursor-pointer hover:bg-[#DDEBF0] transition-colors"
                  >
                      <div className="flex items-center gap-4">
                      <div className="flex flex-col items-center justify-center min-w-[40px]">
                          <span className="text-[#2F4156] text-[20px] font-bold leading-none">16</span>
                          <span className="text-[#2F4156] text-[10px] font-medium uppercase font-bold">ENE</span>
                      </div>
                      <div className="w-[1px] h-12 bg-[#9CA3AF] opacity-50"></div>
                      <div className="flex flex-col">
                          <span className="text-[#2F4156] text-[16px] font-bold leading-tight">{res.title}</span>
                          {isWaitlist ? (
                              <span className="text-[#E5B45E] text-[10px] font-bold uppercase tracking-wide">EN LISTA DE ESPERA</span>
                          ) : (
                              <span className="text-[#9CA3AF] text-[14px] font-medium uppercase tracking-wide">ESPACIO RESERVADO: {res.space}</span>
                          )}
                      </div>
                      </div>
                      {isWaitlist ? (
                          <div className="w-8 h-8 rounded-full bg-[#E5B45E] flex items-center justify-center shrink-0">
                               <HourglassIcon className="w-5 h-5 text-white" />
                          </div>
                      ) : (
                          <div className="w-6 h-6 rounded-full bg-[#69D596] flex items-center justify-center shadow-sm">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="20 6 9 17 4 12"></polyline>
                              </svg>
                          </div>
                      )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center py-6">
              <Typography variant="body1" className="text-[#2F4156] mb-4 text-center text-[14px] font-normal">
                No cuentas con ninguna reservación
              </Typography>
              <Button 
                onClick={() => handleCtaClick('/reservas')}
                disabled={!hasPackages}
                className={`w-auto px-16 h-[45px] rounded-full flex items-center justify-center font-medium text-[14px] transition-all ${
                  hasPackages
                    ? 'bg-[#2F4156] !text-[#C4E5F2] hover:bg-[#C4E5F2] hover:!text-[#2F4156] cursor-pointer'
                    : 'bg-gray-300 !text-gray-500 cursor-not-allowed opacity-60'
                }`}
              >
                Reserva clase
              </Button>
              {!hasPackages && (
                <p className="text-gray-500 text-[12px] mt-3 text-center max-w-[280px]">
                  Necesitas comprar un paquete antes de reservar una clase
                </p>
              )}
            </div>
          )}
        </Card>

        {/* Paquetes Widget */}
        <Card className="mb-6 p-4 rounded-[20px]">
          <div className="flex justify-between items-baseline mb-4 border-b border-gray-350 pb-2">
            <Typography variant="h3" className="text-pilates-dark text-[10px] font-semibold font-['Roboto'] uppercase tracking-wide">
              PAQUETES
            </Typography>
            <Link to="/paquetes" className="text-gray-400 text-[14px] font-normal hover:text-pilates-primary transition-colors">
              Ver todas
            </Link>
          </div>

          {hasPackages ? (
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                {userPackages.map((pkg, index) => (
                   <div key={index} className="w-[88px] h-[88px] bg-[#E5F0F8] rounded-[15px] flex flex-col items-center justify-center shrink-0 cursor-pointer hover:bg-[#DDEBF0] transition-colors" onClick={() => navigate('/paquetes')}>
                      <span className="text-[#2F4156] text-[24px] font-bold leading-none mb-0.5">{pkg.count}</span>
                      <span className="text-[#2F4156] text-[14px] font-normal leading-none">Clases</span>
                   </div>
                ))}
              </div>
          ) : (
              <div className="flex flex-col items-center py-6">
                  <Typography variant="body1" className="text-[#2F4156] mb-6 text-center text-[14px] font-normal">
                      No cuentas con ningún paquete
                  </Typography>
                  <Button 
                      onClick={() => handleCtaClick('/paquetes')}
                      className="w-auto px-24 h-[45px] rounded-full bg-[#2F4156] !text-[#C4E5F2] flex items-center justify-center font-medium text-[14px] hover:bg-[#C4E5F2] hover:!text-[#2F4156]"
                  >
                      Comprar paquete
                  </Button>
              </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Home;
