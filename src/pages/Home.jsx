import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Typography from '../components/ui/Typography';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import AnimatedContent from '../components/animatedComponents/AnimatedContent';
import LogoPilates from '../assets/Logo/Logo_pilates.svg';


import ClockArenaIcon from '../assets/icons/clockarena.svg';

// Icono de reloj de arena animado
const HourglassIcon = ({ className }) => (
    <img 
        src={ClockArenaIcon}
        alt="En espera 1"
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
  const [hasPackages] = useState(true);

  useEffect(() => {
    // Cargar reservas desde localStorage
    const savedReservations = localStorage.getItem('reservations');
    if (savedReservations) {
      const parsed = JSON.parse(savedReservations);
      // Convertir el objeto de reservas { id: { data } } a un array enriquecido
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
  }, []);

  const smallPackages = [
    { id: 1, count: 2, label: 'Clases' },
    { id: 2, count: 10, label: 'Clases' }
  ];

  return (
    <AnimatedContent
      distance={150}
      direction="vertical"
      reverse={false}
      config={{ duration: 1, ease: 'power3.out' }}
      initialOpacity={0}
      animateOpacity={true}
      scale={0.95}
      threshold={0.2}
      className="flex flex-col h-full px-6 pt-1 pb-24 overflow-y-auto"
      style={{ backgroundColor: '#F5F2EF' }}
    >
      {/* Logo Section */}
      <div className="flex justify-center mb-1">
        <img 
            src={LogoPilates} 
            alt="Wave Pilates Logo" 
            style={{ width: '320px', height: '230px' }}
            className="object-contain block"
            loading="eager"
            decoding="sync"
        />
      </div>

      {/* Próxima Reservación */}
      <Card className="mb-6 p-4 rounded-[20px]">
        <div className="flex justify-between items-baseline mb-4 border-b border-gray-100 pb-2">
          <Typography variant="h3" className="text-pilates-dark text-[14px] font-bold uppercase tracking-wide">
            PRÓXIMA RESERVACIÓN
          </Typography>
          <Link to="/reservas" className="text-gray-400 text-[12px] font-normal hover:text-pilates-primary transition-colors">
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
                    className="flex items-center justify-between p-3 bg-[#F8F8F8] rounded-[15px] cursor-pointer hover:bg-gray-100 transition-colors"
                >
                    <div className="flex items-center gap-4">
                    <div className="flex flex-col items-center justify-center min-w-[40px]">
                        <span className="text-[#2F4156] text-[20px] font-bold leading-none">16</span>
                        <span className="text-[#2F4156] text-[10px] font-medium uppercase font-bold">ENE</span>
                    </div>
                    <div className="w-[1px] h-8 bg-gray-200"></div>
                    <div className="flex flex-col">
                        <span className="text-[#2F4156] text-[16px] font-bold leading-tight">{res.title}</span>
                        {isWaitlist ? (
                            <span className="text-[#E5B45E] text-[10px] font-bold uppercase tracking-wide">EN LISTA DE ESPERA</span>
                        ) : (
                            <span className="text-[#9CA3AF] text-[11px] font-medium uppercase tracking-wide">ESPACIO RESERVADO: {res.space}</span>
                        )}
                    </div>
                    </div>
                    {isWaitlist ? (
                        <div className="w-8 h-8 rounded-full bg-[#E5B45E] flex items-center justify-center shrink-0">
                             <HourglassIcon className="w-5 h-5 text-white" />
                        </div>
                    ) : (
                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shadow-sm">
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
            <Typography variant="body1" className="text-[#AEAEAE] mb-4 text-center text-[14px] font-normal">
              No cuentas con ninguna reservación
            </Typography>
            <Button 
              variant="secondary" 
              onClick={() => navigate('/reservas')}
              className="w-full h-[45px] rounded-full flex items-center justify-center p-0 font-medium text-[14px]"
            >
              Reservar una clase
            </Button>
          </div>
        )}
      </Card>

      {/* Paquetes Widget */}
      <Card className="mb-6 p-4 rounded-[20px]">
        <div className="flex justify-between items-baseline mb-4 border-b border-gray-100 pb-2">
          <Typography variant="h3" className="text-pilates-dark text-[14px] font-bold uppercase tracking-wide">
            PAQUETES
          </Typography>
          <Link to="/paquetes" className="text-gray-400 text-[12px] font-normal hover:text-pilates-primary transition-colors">
            Ver todos
          </Link>
        </div>

        <div className="flex gap-3">
          {smallPackages.map((pkg) => (
             <div key={pkg.id} className="flex-1 bg-[#F8F8F8] rounded-[15px] p-4 flex flex-col items-center justify-center aspect-square cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => navigate('/paquetes')}>
                <span className="text-[#2F4156] text-[32px] font-bold leading-none">{pkg.count}</span>
                <span className="text-[#9CA3AF] text-[12px] font-medium">{pkg.label}</span>
             </div>
          ))}
        </div>
      </Card>
    </AnimatedContent>
  );
};

export default Home;
