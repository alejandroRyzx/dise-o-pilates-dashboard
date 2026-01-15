import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Typography from '../components/ui/Typography';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import StaggeredList from '../components/animatedComponents/StaggeredList';
import PilatesIcon from '../assets/icons/pilates_2320695 1.svg';

const CalendarDay = ({ day, date, isSelected, badgeCount, isMarked, onClick }) => {
  return (
    <div 
        onClick={onClick}
        className={`flex flex-col items-center justify-center flex-shrink-0 cursor-pointer z-10 transition-all duration-200 ${isSelected || isMarked ? 'opacity-100' : 'opacity-50'}`}
        style={{ 
          minWidth: 'clamp(45px, 12vw, 55px)',
          width: 'clamp(45px, 12vw, 55px)'
        }}
    >
        <span className="text-[#2F4156] font-medium mb-2" style={{ fontSize: 'clamp(11px, 2.8vw, 12px)' }}>{day}</span>
        <div className={`
            relative flex items-center justify-center rounded-full border border-transparent transition-all duration-200
            ${isSelected ? 'border-[#2F4156] scale-110' : ''}
            ${isMarked ? 'bg-white shadow-sm' : ''}
        `}
        style={{
          width: 'clamp(38px, 10vw, 44px)',
          height: 'clamp(38px, 10vw, 44px)'
        }}
        >
            <span 
              className={`font-medium ${isSelected ? 'text-[#2F4156] font-bold' : 'text-[#2F4156]'}`}
              style={{ fontSize: 'clamp(15px, 4vw, 17px)' }}
            >
              {date}
            </span>
            {badgeCount > 0 && (
                <div 
                  className="absolute -top-1 -right-1 bg-[#2F4156] rounded-full flex items-center justify-center text-white border-2 border-[#CBE4EE]"
                  style={{
                    width: 'clamp(18px, 5vw, 22px)',
                    height: 'clamp(18px, 5vw, 22px)',
                    fontSize: 'clamp(9px, 2.5vw, 11px)'
                  }}
                >
                    {badgeCount}
                </div>
            )}
        </div>
        <div 
          className={`rounded-full mt-1 transition-all duration-200 ${isMarked ? 'bg-[#2F4156]' : 'bg-transparent'}`}
          style={{
            width: 'clamp(5px, 1.5vw, 7px)',
            height: 'clamp(5px, 1.5vw, 7px)'
          }}
        />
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

const ClassCard = ({ classData, isOpen, isReserved, isWaitlist, reservedSpace, waitlistPosition, cancellationDeadline, onClick, onReserve, onJoinWaitlist, onCancel }) => {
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
                <span 
                  className="text-[#2F4156] font-semibold mr-2"
                  style={{ fontSize: 'clamp(14px, 3.5vw, 16px)' }}
                >
                  {classData.time}
                </span>
                <span 
                  className="text-[#9CA3AF] font-normal"
                  style={{ fontSize: 'clamp(12px, 3vw, 14px)' }}
                >
                  {classData.duration}
                </span>
            </div>
            
            <div className="bg-white rounded-[20px] shadow-sm overflow-hidden">
                <div 
                    onClick={onClick}
                    className="flex items-center justify-between cursor-pointer active:scale-[0.99] transition-transform"
                    style={{
                      padding: 'clamp(12px, 3vw, 16px)',
                      minHeight: 'clamp(75px, 18vw, 85px)'
                    }}
                >
                    <div className="flex items-center gap-3">
                        <div 
                          className="bg-[#F0F4F8] rounded-full flex items-center justify-center shrink-0"
                          style={{
                            width: 'clamp(50px, 13vw, 60px)',
                            height: 'clamp(50px, 13vw, 60px)'
                          }}
                        >
                             <img 
                               src={PilatesIcon} 
                               alt="Pilates" 
                               style={{
                                 width: 'clamp(38px, 10vw, 44px)',
                                 height: 'clamp(38px, 10vw, 44px)'
                               }}
                             />
                        </div>
                        
                        <div className="flex flex-col">
                            <span 
                              className="text-[#2F4156] font-bold leading-tight"
                              style={{ fontSize: 'clamp(14px, 3.5vw, 16px)' }}
                            >
                              {classData.title}
                            </span>
                            <span 
                              className="text-[#9CA3AF] font-normal"
                              style={{ fontSize: 'clamp(12px, 3vw, 14px)' }}
                            >
                              {classData.instructor}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center">
                        {showReservedUI && (
                             <div className="w-6 h-6 rounded-full bg-[#69D596] flex items-center justify-center shrink-0 mr-0 self-start mt-1">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12"></polyline>
                                </svg>
                            </div>
                        )}

                        <div className={`w-[1px] h-14 bg-gray-300 ${showReservedUI ? 'ml-3 mr-4' : 'mx-4'}`}></div>
                        
                        {showReservedUI ? (
                            <div className="flex flex-col items-center">
                                <span className="text-[#477C91] text-[20px] font-bold leading-none">{classData.spots}</span>
                                <span className="text-[#9CA3AF] text-[12px] font-normal leading-tight text-center w-20">Espacios disponibles</span>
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
                                    <span className={`${classData.spots === 0 ? 'text-[#9CA3AF]' : 'text-[#477C91]'} text-[20px] font-bold leading-none`}>{classData.spots}</span>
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
                            <div className="text-center mb-3 mt-4">
                                {showWaitlistUI ? (
                                    <span className="text-[#2F4156] text-[13px] font-normal tracking-wide">Eres número <span className="font-semibold">{waitlistPosition}</span> en la lista de espera</span>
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
                                className="w-[70%] mx-auto block h-[45px] rounded-full bg-[#FF6584] hover:bg-[#FF4069] text-white font-medium transition-colors"
                            >
                                {showWaitlistUI ? 'Cancelar lista de espera' : 'Cancelar reserva'}
                            </button>
                        </div>
                    )}
                </div>

                {/* Expanded Content - Only for non-reserved classes */}
                {!showReservedUI && !showWaitlistUI && (
                    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-24' : 'max-h-0'}`}>
                        <div 
                          className="bg-[#FAFAFA] shadow-[inset_0px_4px_6px_rgba(0,0,0,0.02)] rounded-[20px]"
                          style={{
                            padding: 'clamp(12px, 3vw, 16px) clamp(12px, 3vw, 16px) clamp(20px, 5vw, 24px)'
                          }}
                        >
                            {classData.spots === 0 ? (
                                <Button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onJoinWaitlist(classData);
                                    }}
                                    className="mx-auto block rounded-full bg-[#2F4156] !text-[#C4E5F2] font-medium"
                                    style={{
                                      width: 'clamp(240px, 70%, 280px)',
                                      height: 'clamp(42px, 11vw, 48px)',
                                      fontSize: 'clamp(13px, 3.2vw, 15px)'
                                    }}
                                >
                                    Unirme a lista de espera
                                </Button>
                            ) : (
                                <Button 
                                    onClick={onReserve}
                                    className="mx-auto block rounded-full bg-[#2F4156] !text-[#C4E5F2] font-medium"
                                    style={{
                                      width: 'clamp(240px, 70%, 280px)',
                                      height: 'clamp(42px, 11vw, 48px)',
                                      fontSize: 'clamp(13px, 3.2vw, 15px)'
                                    }}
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

  const [startDay, setStartDay] = useState(12);
  const [slideDirection, setSlideDirection] = useState('right');
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isProcessingReservation, setIsProcessingReservation] = useState(false);

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      handleNextWeek();
    }
    if (isRightSwipe) {
      handlePrevWeek();
    }
  };

  const weekDays = Array.from({ length: 7 }, (_, i) => {
      const date = startDay + i;
      const dayNames = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'];
      const dayIndex = i % 7;
      
      let badge = 0;
      if (date === 16) badge = 6;
      else if (date === 13) badge = 3;
      else if (date === 17) badge = 8;
      else if (date === 18) badge = 4;
      
      return {
          day: dayNames[dayIndex],
          date: date,
          badge: badge,
          isMarked: badge > 0
      };
  });

  const handlePrevWeek = () => {
      setSlideDirection('left');
      setStartDay(prev => prev - 7);
  };

  const handleNextWeek = () => {
      setSlideDirection('right');
      setStartDay(prev => prev + 7);
  };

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
      const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
      if (!isAuthenticated) {
          navigate('/login');
          return;
      }
      setSelectedClassForReservation(classData);
      setShowSpaceModal(true);
      setExpandedClass(null);
  };

  const handleJoinWaitlist = (classData) => {
      const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
      if (!isAuthenticated) {
          navigate('/login');
          return;
      }
      // Agregar directamente a lista de espera
      const newReservations = {
          ...reservations,
          [classData.id]: {
              space: null, // No space assigned
              status: 'waitlist', // Marker for waitlist
              cancellationDeadline: null, // No deadline usually for waitlist or diff logic
              waitlistPosition: Math.floor(Math.random() * 2) + 2 // Simulated position 2 or 3
          }
      };
      setReservations(newReservations);
      localStorage.setItem('reservations', JSON.stringify(newReservations));
      setShowWaitlistSuccessModal(true);
      setExpandedClass(null); // Close card
  };

  const handleSpaceConfirm = (space) => {
      setIsProcessingReservation(true);
      
      // Simulate network request
      setTimeout(() => {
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
          
          setIsProcessingReservation(false);
          
          navigate('/reserva-confirmada', { 
              state: { 
                  classData: selectedClassForReservation,
                  space: space
              } 
          });
      }, 2000);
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
      <div className="responsive-container pt-0 pb-1 md:pt-2 md:pb-4" style={{ marginTop: '-4px' }}>
        <Typography variant="h1" className="text-[#2F4156] text-[24px] font-bold mb-0">
          Reservar
        </Typography>

        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-0 px-2">
            <button 
                onClick={handlePrevWeek}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors touch-button"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2F4156" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
            </button>
            
            <span className="text-[#2F4156] text-[16px] font-semibold uppercase tracking-wide">
                Enero
            </span>

            <button 
                onClick={handleNextWeek}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors touch-button"
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2F4156" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </button>
        </div>

        {/* Calendar */}
        <div 
            key={startDay}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            className={`flex justify-between items-center gap-1 w-full pb-2 ${slideDirection === 'right' ? 'animate-slide-in-right' : 'animate-slide-in-left'}`}
            style={{
              maxWidth: '100%',
              overflowX: 'auto',
              WebkitOverflowScrolling: 'touch',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}
        >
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
      <div 
        className="flex-1 bg-[#F5F2EF] rounded-t-[35px] responsive-container overflow-y-auto smooth-scroll"
        style={{ paddingTop: 'clamp(8px, 2vw, 12px)' }}
      >
        
        {/* Location Badge */}
        <div className="mb-4 mt-2">
            <span className="inline-block bg-[#2F4156] text-white text-[12px] font-medium px-4 py-1.5 rounded-full shadow-sm">
                Surf City
            </span>
        </div>

        <StaggeredList className="pb-8" delay={0.1}>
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
                waitlistPosition={reservation?.waitlistPosition}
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
        isProcessing={isProcessingReservation}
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
const SpaceSelectionModal = ({ isOpen, onClose, onConfirm, availableSpaces = [], isProcessing = false }) => {
    const [selectedSpace, setSelectedSpace] = useState(null);

    useEffect(() => {
        // Reset selected space when modal closes
        if (!isOpen) {
            setSelectedSpace(null);
        }
    }, [isOpen]);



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
        <Modal 
            isOpen={isOpen} 
            onClose={onClose}
            position="bottom"
            fullWidth={true}
            noPadding={true}
        >
            <div 
              className="relative w-full bg-white rounded-t-[30px]"
              style={{
                padding: 'clamp(20px, 5vw, 24px)',
                paddingBottom: 'clamp(60px, 15vw, 75px)',
                minHeight: 'clamp(400px, 54vh, 470px)'
              }}
            >
                <h3 
                  className="text-[#2F4156] font-bold text-center font-['Roboto']"
                  style={{
                    fontSize: 'clamp(18px, 4.5vw, 20px)',
                    marginTop: 'clamp(40px, 10vw, 48px)',
                    marginBottom: 'clamp(24px, 6vw, 32px)'
                  }}
                >
                    Selecciona tu espacio
                </h3>

                <div 
                  className="grid grid-cols-5"
                  style={{
                    gap: 'clamp(10px, 2.5vw, 12px)',
                    padding: '0 clamp(16px, 4vw, 20px)',
                    marginBottom: 'clamp(24px, 6vw, 32px)'
                  }}
                >
                    {spaces.map((space) => {
                        const isAvailable = availableSpaces.includes(space);
                        const isSelected = selectedSpace === space;
                        
                        return (
                            <button
                                key={space}
                                onClick={() => handleSpaceClick(space)}
                                disabled={!isAvailable}
                                className={`
                                    rounded-[12px] flex items-center justify-center font-medium transition-all
                                    ${isSelected 
                                        ? 'bg-[#CBE4EE] text-[#2F4156] border-2 border-[#477C91]' 
                                        : isAvailable
                                            ? 'bg-[#F3F4F6] text-[#2F4156] border-2 border-transparent hover:bg-gray-200 cursor-pointer'
                                            : 'bg-gray-100 text-gray-400 border-2 border-transparent cursor-not-allowed'
                                    }
                                `}
                                style={{
                                  height: 'clamp(50px, 13vw, 56px)',
                                  fontSize: 'clamp(16px, 4vw, 18px)'
                                }}
                            >
                                {space}
                            </button>
                        );
                    })}
                </div>

                <Button 
                    onClick={handleConfirm}
                    disabled={!selectedSpace || isProcessing}
                    className="mx-auto block rounded-full bg-[#2F4156] !text-[#C4E5F2] font-medium flex items-center justify-center gap-2"
                    style={{
                      width: 'clamp(280px, 80%, 320px)',
                      height: 'clamp(48px, 12vw, 52px)',
                      fontSize: 'clamp(15px, 3.5vw, 16px)',
                      marginTop: 'clamp(64px, 16vw, 80px)'
                    }}
                >
                    {isProcessing ? (
                        <>
                            <svg 
                              className="animate-spin text-[#C4E5F2]" 
                              xmlns="http://www.w3.org/2000/svg" 
                              fill="none" 
                              viewBox="0 0 24 24"
                              style={{
                                width: 'clamp(18px, 4.5vw, 20px)',
                                height: 'clamp(18px, 4.5vw, 20px)'
                              }}
                            >
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>Confirmando...</span>
                        </>
                    ) : (
                        "Confirmar selección"
                    )}
                </Button>
            </div>
        </Modal>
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
                    className="w-full h-[50px] rounded-full bg-[#2F4156] hover:bg-[#1F2D3D] !text-[#C4E5F2] mb-3"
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
// Modal de éxito lista de espera
const WaitlistSuccessModal = ({ isOpen, onClose }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [shouldRender, setShouldRender] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setShouldRender(true);
            // Pequeño delay para permitir que el navegador renderice antes de aplicar la clase de transición
            requestAnimationFrame(() => {
                setIsVisible(true);
            });
        } else {
            setIsVisible(false);
            const timer = setTimeout(() => {
                setShouldRender(false);
            }, 300); // 300ms matches duration-300
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    if (!shouldRender) return null;

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-6 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 bg-black/50" onClick={onClose} />
            
            <div className={`
                bg-white rounded-[25px] p-8 max-w-sm w-full relative flex flex-col items-center text-center z-10
                transition-all duration-300 transform 
                ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
            `}>
                
                <div className="w-24 h-24 mb-4 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Lottie animationData={checkAnimation} loop={false} />
                    </div>
                </div>

                <h3 className="text-[#2F4156] text-[18px] font-bold mb-4 leading-tight">
                    Has sido agregado a la lista de espera
                </h3>
                
                <p className="text-[#404040] text-[14px] mb-8 leading-relaxed">
                    Hemos registrado tu reserva. Puedes consultar la información en tu cuenta.
                </p>

                <Button 
                    onClick={onClose}
                    className="w-full h-[50px] rounded-full bg-[#2F4156] !text-[#C4E5F2]"
                >
                    Continuar
                </Button>
            </div>
        </div>
    );
};


export default Reservas;
