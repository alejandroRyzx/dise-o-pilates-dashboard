import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Typography from '../components/ui/Typography';
import Button from '../components/ui/Button';
import StaggeredList from '../components/animatedComponents/StaggeredList';
import PilatesIcon from '../assets/icons/pilates_2320695 1.svg';

const CalendarDay = ({ day, date, isSelected, badgeCount, isMarked, onClick }) => {
  return (
    <div 
        onClick={onClick}
        className={`flex flex-col items-center justify-center min-w-[45px] cursor-pointer z-10 transition-opacity duration-200 ${isSelected || isMarked ? 'opacity-100' : 'opacity-50'}`}
    >
        <span className="text-[#2F4156] text-[12px] font-medium mb-2">{day}</span>
        <div className={`
            relative w-[40px] h-[40px] flex items-center justify-center rounded-full border border-transparent transition-all duration-200
            ${isSelected ? 'border-[#2F4156] scale-110' : ''}
            ${isMarked ? 'bg-white shadow-sm' : ''}
        `}>
            <span className={`text-[16px] font-medium ${isSelected ? 'text-[#2F4156] font-bold' : 'text-[#2F4156]'}`}>{date}</span>
            {badgeCount > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#2F4156] rounded-full flex items-center justify-center text-white text-[10px] border-2 border-[#CBE4EE]">
                    {badgeCount}
                </div>
            )}
        </div>
        <div className={`w-1.5 h-1.5 rounded-full mt-1 transition-all duration-200 ${isMarked ? 'bg-[#2F4156]' : 'bg-transparent'}`}></div>
    </div>
  );
};

import ClockArenaIcon from '../assets/icons/clockarena.svg';

// Icono de reloj de arena animado
const HourglassIcon = ({ className }) => (
    <img 
        src={ClockArenaIcon}
        alt="En espera"
        className={`${className} animate-spin-slow`}
    />
);

const ClassCard = ({ classData, isOpen, isReserved, isWaitlist, reservedSpace, cancellationDeadline, onClick, onReserve, onJoinWaitlist, onCancel }) => {
    const [timeRemaining, setTimeRemaining] = useState('');

    useEffect(() => {
        if (!isReserved || !cancellationDeadline) return;

        const updateCountdown = () => {
            const now = new Date();
            const deadline = new Date(cancellationDeadline);
            const diff = deadline - now;
            
            if (diff <= 0) {
                setTimeRemaining('0hrs y 0min');
                return;
            }
            const hours = Math.floor(diff / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            setTimeRemaining(`${hours}hrs y ${minutes}min`);
        };

        updateCountdown();
        const interval = setInterval(updateCountdown, 1000);
        return () => clearInterval(interval);
    }, [isReserved, cancellationDeadline]);

    // Determinar estado de la tarjeta
    const showWaitlistUI = isWaitlist;
    const showReservedUI = isReserved && !isWaitlist;

    return (
        <div className="mb-4">
            <div className="flex items-baseline mb-2">
                <span className="text-[#2F4156] text-[16px] font-bold mr-2">{classData.time}</span>
                <span className="text-[#9CA3AF] text-[14px] font-normal">{classData.duration}</span>
            </div>
            
            <div className="bg-white rounded-[20px] shadow-sm overflow-hidden">
                <div 
                    onClick={onClick}
                    className="p-4 flex items-center justify-between cursor-pointer active:scale-[0.99] transition-transform min-h-[85px]"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-[60px] h-[60px] bg-[#F0F4F8] rounded-full flex items-center justify-center shrink-0">
                             <img src={PilatesIcon} alt="Pilates" className="w-[44px] h-[44px]" />
                        </div>
                        
                        <div className="flex flex-col">
                            <span className="text-[#2F4156] text-[16px] font-bold leading-tight">{classData.title}</span>
                            <span className="text-[#9CA3AF] text-[14px] font-normal">{classData.instructor}</span>
                        </div>
                    </div>

                    <div className="flex items-center">
                        <div className="w-[1px] h-8 bg-gray-100 mx-4"></div>
                        
                        {showReservedUI ? (
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="20 6 9 17 4 12"></polyline>
                                    </svg>
                                </div>
                                <div className="flex flex-col items-center">
                                    <span className="text-[#2F4156] text-[20px] font-bold leading-none">{classData.spots}</span>
                                    <span className="text-[#9CA3AF] text-[12px] font-normal leading-tight text-center w-20">Espacios disponibles</span>
                                </div>
                            </div>
                        ) : showWaitlistUI ? (
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-[#E5B45E] flex items-center justify-center shrink-0">
                                    <HourglassIcon className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex flex-col items-center">
                                    <span className="text-[#E5B45E] text-[11px] font-bold leading-none text-center w-20 uppercase">En lista de espera</span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <div className="flex flex-col items-center mr-2">
                                    <span className={`${classData.spots === 0 ? 'text-[#9CA3AF]' : 'text-[#2F4156]'} text-[20px] font-bold leading-none`}>{classData.spots}</span>
                                    <span className="text-[#9CA3AF] text-[12px] font-normal leading-tight text-center w-20">Espacios disponibles</span>
                                </div>
                            </div>
                        )}
                         <svg 
                            width="20" 
                            height="20" 
                            viewBox="0 0 24 24" 
                            fill="none" 
                            stroke="#2F4156" 
                            strokeWidth="2" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                            className={`transition-transform duration-200 ml-2 ${isOpen ? 'rotate-180' : ''}`}
                        >
                            <path d="M6 9l6 6 6-6" />
                        </svg>
                    </div>
                </div>

                {/* Reservation Info - Always visible when reserved */}
                <div className={`overflow-hidden transition-all duration-300 ${(showReservedUI || showWaitlistUI) && isOpen ? 'max-h-48' : 'max-h-0'}`}>
                    {(showReservedUI || showWaitlistUI) && (
                        <div className="px-4 pb-4 bg-gray-50">
                            <div className="text-center mb-3">
                                {showWaitlistUI ? (
                                    <span className="text-[#E5B45E] text-[14px] font-bold tracking-wide">ESTÁS EN LISTA DE ESPERA</span>
                                ) : (
                                    <span className="text-[#2F4156] text-[14px] font-bold">ESPACIO RESERVADO: {reservedSpace}</span>
                                )}
                            </div>
                            
                            {showReservedUI && (
                                <p className="text-[#2F4156] text-[12px] text-center mb-3">
                                    El período de cancelación termina en <span className="font-semibold">{timeRemaining}</span>
                                </p>
                            )}
                            
                            <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onCancel(classData.id);
                                }}
                                className="w-full h-[45px] rounded-full bg-[#FF6B6B] hover:bg-[#FF5252] text-white font-medium transition-colors"
                            >
                                {showWaitlistUI ? 'Salir de lista de espera' : 'Cancelar reserva'}
                            </button>
                        </div>
                    )}
                </div>

                {/* Expanded Content - Only for non-reserved classes */}
                {!showReservedUI && !showWaitlistUI && (
                    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-24' : 'max-h-0'}`}>
                        <div className="px-4 pb-4">
                            {classData.spots === 0 ? (
                                <Button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onJoinWaitlist(classData);
                                    }}
                                    className="w-full h-[45px] rounded-full bg-[#2F4156] text-white"
                                >
                                    Unirme a lista de espera
                                </Button>
                            ) : (
                                <Button 
                                    onClick={onReserve}
                                    className="w-full h-[45px] rounded-full"
                                >
                                    Reservar clase
                                </Button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Import Lottie globally or pass it down. Assuming simple image or available component for waitlist modal logic
import Lottie from "lottie-react";
import checkAnimation from "../assets/animations/check.json";

const Reservas = () => {
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState(16);
  const [isLoaded, setIsLoaded] = useState(false);
  const [expandedClass, setExpandedClass] = useState(null);
  const [showSpaceModal, setShowSpaceModal] = useState(false);
  const [selectedClassForReservation, setSelectedClassForReservation] = useState(null);
  const [reservations, setReservations] = useState({});
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showWaitlistSuccessModal, setShowWaitlistSuccessModal] = useState(false);
  const [classToCancel, setClassToCancel] = useState(null);

  useEffect(() => {
    setIsLoaded(true);
    // Cargar reservaciones desde localStorage
    const savedReservations = localStorage.getItem('reservations');
    if (savedReservations) {
      setReservations(JSON.parse(savedReservations));
    }
  }, []);

  const weekDays = Array.from({ length: 7 }, (_, i) => {
      const date = 12 + i;
      const dayNames = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'];
      const dayIndex = i % 7;
      
      let badge = 0;
      if (date === 16) badge = 6;
      else if (date === 13) badge = 3;
      
      return {
          day: dayNames[dayIndex],
          date: date,
          badge: badge,
          isMarked: badge > 0
      };
  });

  // Clases con espacios disponibles específicos
  const classes = [
      { 
          id: 1, 
          time: '8:00 AM', 
          duration: '50 min', 
          title: 'Full Body', 
          instructor: 'Instructor', 
          spots: 0,
          availableSpaces: []
      },
      { 
          id: 2, 
          time: '9:00 AM', 
          duration: '50 min', 
          title: 'Full Body', 
          instructor: 'Instructor', 
          spots: 5,
          availableSpaces: [1, 3, 5, 7, 9]
      },
      { 
          id: 3, 
          time: '10:00 AM', 
          duration: '50 min', 
          title: 'Full Body', 
          instructor: 'Instructor', 
          spots: 3,
          availableSpaces: [2, 6, 10]
      },
      { 
          id: 4, 
          time: '11:00 AM', 
          duration: '50 min', 
          title: 'Full Body', 
          instructor: 'Instructor', 
          spots: 1,
          availableSpaces: [4]
      },
  ];

  const handleClassClick = (classId) => {
      setExpandedClass(expandedClass === classId ? null : classId);
  };

  const handleReserveClick = (classData) => {
      setSelectedClassForReservation(classData);
      setShowSpaceModal(true);
      setExpandedClass(null);
  };

  const handleJoinWaitlist = (classData) => {
      // Agregar directamente a lista de espera
      const newReservations = {
          ...reservations,
          [classData.id]: {
              space: null, // No space assigned
              status: 'waitlist', // Marker for waitlist
              cancellationDeadline: null // No deadline usually for waitlist or diff logic
          }
      };
      setReservations(newReservations);
      localStorage.setItem('reservations', JSON.stringify(newReservations));
      setShowWaitlistSuccessModal(true);
      setExpandedClass(null); // Close card
  };

  const handleSpaceConfirm = (space) => {
      setShowSpaceModal(false);
      
      const now = new Date();
      const deadline = new Date(now.getTime() + (4 * 60 * 60 * 1000) + (55 * 60 * 1000));
      
      const newReservations = {
          ...reservations,
          [selectedClassForReservation.id]: {
              space: space,
              status: 'confirmed',
              cancellationDeadline: deadline.toISOString()
          }
      };
      
      setReservations(newReservations);
      localStorage.setItem('reservations', JSON.stringify(newReservations));
      
      navigate('/reserva-confirmada', { 
          state: { 
              classData: selectedClassForReservation,
              space: space
          } 
      });
  };

  const handleCancelReservation = (classId) => {
      const classData = classes.find(c => c.id === classId);
      setClassToCancel(classData);
      setShowCancelModal(true);
  };

  const confirmCancellation = () => {
      if (!classToCancel) return;

      const newReservations = { ...reservations };
      delete newReservations[classToCancel.id];
      setReservations(newReservations);
      localStorage.setItem('reservations', JSON.stringify(newReservations));
      
      setShowCancelModal(false);
      setClassToCancel(null);
  };

  return (
    <div className={`flex flex-col h-full bg-[#CBE4EE] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Header */}
      <div className="px-6 pt-2 pb-6 md:pt-8 md:pb-10">
        <Typography variant="h1" className="text-[#2F4156] text-[24px] font-bold mb-6">
          Reservar
        </Typography>

        {/* Calendar */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {weekDays.map((item) => (
                <CalendarDay 
                    key={item.date}
                    day={item.day}
                    date={item.date}
                    isSelected={selectedDay === item.date}
                    badgeCount={item.badge}
                    isMarked={item.isMarked}
                    onClick={() => setSelectedDay(item.date)}
                />
            ))}
        </div>
      </div>

      {/* Content Sheet */}
      <div className="flex-1 bg-[#F5F2EF] rounded-t-[35px] px-6 pt-6 md:pt-8 overflow-y-auto">
        <StaggeredList className="pb-24" delay={0.1}>
          {classes.map((classData) => {
            const reservation = reservations[classData.id];
            return (
              <ClassCard 
                key={classData.id}
                classData={classData}
                isOpen={expandedClass === classData.id}
                isReserved={!!reservation}
                isWaitlist={reservation?.status === 'waitlist'}
                reservedSpace={reservation?.space}
                cancellationDeadline={reservation?.cancellationDeadline}
                onClick={() => handleClassClick(classData.id)}
                onReserve={() => handleReserveClick(classData)}
                onJoinWaitlist={handleJoinWaitlist}
                onCancel={handleCancelReservation}
              />
            );
          })}
        </StaggeredList>
      </div>

      {/* Space Selection Modal */}
      <SpaceSelectionModal 
        isOpen={showSpaceModal}
        onClose={() => setShowSpaceModal(false)}
        onConfirm={handleSpaceConfirm}
        availableSpaces={selectedClassForReservation?.availableSpaces || []}
      />

      {/* Cancellation Modal */}
      <CancellationModal 
        isOpen={showCancelModal}
        onClose={() => setShowCancelModal(false)}
        onConfirm={confirmCancellation}
        className={classToCancel?.title}
        isWaitlist={reservations[classToCancel?.id]?.status === 'waitlist'}
      />

      {/* Waitlist Success Modal */}
        <WaitlistSuccessModal 
            isOpen={showWaitlistSuccessModal}
            onClose={() => setShowWaitlistSuccessModal(false)}
        />
    </div>
  );
};

// Modal de selección de espacio
const SpaceSelectionModal = ({ isOpen, onClose, onConfirm, availableSpaces = [] }) => {
    const [selectedSpace, setSelectedSpace] = useState(null);

    useEffect(() => {
        // Reset selected space when modal closes
        if (!isOpen) {
            setSelectedSpace(null);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const totalSpaces = 10;
    const spaces = Array.from({ length: totalSpaces }, (_, i) => i + 1);

    const handleConfirm = () => {
        if (selectedSpace) {
            onConfirm(selectedSpace);
            setSelectedSpace(null);
        }
    };

    const handleSpaceClick = (space) => {
        // Solo permitir seleccionar si el espacio está disponible
        if (availableSpaces.includes(space)) {
            setSelectedSpace(space);
        }
    };

    return (
        <div 
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6 animate-fadeIn"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-[25px] p-6 max-w-sm w-full relative animate-scaleIn"
                onClick={(e) => e.stopPropagation()}
            >
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2F4156" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>

                <h3 className="text-[#2F4156] text-[18px] font-bold text-center mb-6">
                    Selecciona tu espacio
                </h3>

                <div className="grid grid-cols-5 gap-3 mb-6">
                    {spaces.map((space) => {
                        const isAvailable = availableSpaces.includes(space);
                        const isSelected = selectedSpace === space;
                        
                        return (
                            <button
                                key={space}
                                onClick={() => handleSpaceClick(space)}
                                disabled={!isAvailable}
                                className={`
                                    h-12 rounded-lg flex items-center justify-center text-[16px] font-medium transition-all
                                    ${isSelected 
                                        ? 'bg-[#CBE4EE] text-[#2F4156] border-2 border-[#2F4156]' 
                                        : isAvailable
                                            ? 'bg-gray-100 text-[#2F4156] border-2 border-transparent hover:bg-gray-200 cursor-pointer'
                                            : 'bg-gray-300 text-gray-500 border-2 border-transparent cursor-not-allowed opacity-50'
                                    }
                                `}
                            >
                                {space}
                            </button>
                        );
                    })}
                </div>

                <Button 
                    onClick={handleConfirm}
                    disabled={!selectedSpace}
                    className="w-full h-[50px] rounded-full"
                >
                    Confirmar selección
                </Button>
            </div>
        </div>
    );
};

// Modal de confirmación de cancelación
const CancellationModal = ({ isOpen, onClose, onConfirm, className, isWaitlist }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [shouldRender, setShouldRender] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setShouldRender(true);
            requestAnimationFrame(() => {
                setIsVisible(true);
            });
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => {
                setShouldRender(false);
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!shouldRender) return null;

    const titleText = isWaitlist ? 'Salir de lista de espera' : 'Cancelar reserva';
    const confirmText = isWaitlist ? 'Salir de lista de espera' : 'Cancelar reserva';
    const cancelText = isWaitlist ? 'No, mantenerme en espera' : 'No, mantener reserva';
    const messageText = isWaitlist 
        ? `¿Deseas salir de la lista de espera de ${className}?`
        : `¿Deseas cancelar tu reserva de ${className}?`;

    return (
        <div 
            className={`fixed inset-0 z-50 flex items-center justify-center p-6 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
            <div className="absolute inset-0 bg-black/50" onClick={onClose} />

            <div 
                className={`
                    bg-white rounded-[25px] p-6 max-w-sm w-full relative z-10 
                    transition-all duration-300 ease-out transform
                    ${isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'}
                `}
                onClick={(e) => e.stopPropagation()}
            >
                <h3 className="text-[#2F4156] text-[18px] font-bold text-center mb-2">
                    {titleText}
                </h3>
                <p className="text-[#2F4156] text-[14px] text-center mb-6 px-4">
                    {messageText}
                </p>

                <Button 
                    onClick={onConfirm}
                    className="w-full h-[50px] rounded-full bg-[#2F4156] hover:bg-[#1F2D3D] text-white mb-3"
                >
                    {confirmText}
                </Button>
                
                <button 
                    onClick={onClose}
                    className="w-full h-[50px] rounded-full text-[#2F4156] font-medium hover:bg-gray-50 transition-colors"
                >
                    {cancelText}
                </button>
            </div>
        </div>
    );
};

// Modal de éxito lista de espera
const WaitlistSuccessModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50 animate-fadeIn">
            <div className="bg-white rounded-[25px] p-8 max-w-sm w-full relative animate-scaleIn flex flex-col items-center text-center">
                {/* Confetti Background would go here if using CSS confetti, but we use Lottie Icon */}
                
                <div className="w-24 h-24 mb-4 relative">
                    {/* Background confetti effect can be part of Lottie or CSS */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Lottie animationData={checkAnimation} loop={false} />
                    </div>
                </div>

                <h3 className="text-[#2F4156] text-[20px] font-bold mb-4 leading-tight">
                    Has sido agregado a la lista de espera
                </h3>
                
                <p className="text-[#9CA3AF] text-[14px] mb-8 leading-relaxed">
                    Hemos registrado tu reserva. Puedes consultar la información en tu cuenta.
                </p>

                <Button 
                    onClick={onClose}
                    className="w-full h-[50px] rounded-full bg-[#2F4156] text-white"
                >
                    Continuar
                </Button>
            </div>
        </div>
    );
};


export default Reservas;
