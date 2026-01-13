import { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';

const Modal = ({ isOpen, onClose, children, position = 'center', fullWidth = false, noPadding = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [isAnimatingIn, setIsAnimatingIn] = useState(false);
  const [isClosingDrag, setIsClosingDrag] = useState(false);

  // Drag-to-dismiss logic
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartY = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setIsClosingDrag(false);
      setDragOffset(0);
      setShouldRender(true);
      setIsAnimatingIn(true);
      requestAnimationFrame(() => setIsVisible(true));
      document.body.style.overflow = 'hidden';

      // Remove animation class after duration to prevent conflicts with drag
      const timer = setTimeout(() => setIsAnimatingIn(false), 300);
      return () => clearTimeout(timer);

    } else {
      setIsVisible(false);
      const timer = setTimeout(() => {
        setShouldRender(false);
        setDragOffset(0); 
        document.body.style.overflow = 'unset';
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
    setIsDragging(true);
    setIsAnimatingIn(false); 
  };

  const handleTouchMove = (e) => {
    if (touchStartY.current === null) return;
    const currentY = e.touches[0].clientY;
    const diff = currentY - touchStartY.current;
    
    if (diff > 0) {
      setDragOffset(diff);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    touchStartY.current = null;
    
    if (dragOffset > 100) {
      // Smooth exit: continue movement off-screen
      setIsClosingDrag(true);
      setDragOffset(window.innerHeight); // Push completely off screen
      
      // Fade out backdrop IMMEDIATELY while card slides out
      setIsVisible(false);

      setTimeout(() => {
          onClose();
      }, 300); 
    } else {
      setDragOffset(0);
    }
  };

  if (!shouldRender) return null;

  return createPortal(
    <div className={`absolute inset-0 z-50 flex ${position === 'center' ? 'items-center p-6' : 'items-end'} justify-center ${fullWidth && position !== 'center' ? 'px-0 pb-0' : 'px-4 pb-6'}`}>
      <div 
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`} 
        onClick={onClose}
      />
      <div 
        className={`
        relative bg-white w-full ${fullWidth ? '' : 'max-w-[375px]'}
        ${position === 'center' ? 'rounded-[30px]' : (fullWidth ? 'rounded-t-[40px]' : 'rounded-[35px]')} shadow-2xl overflow-hidden ${position !== 'center' ? 'mb-safe' : ''} ${!noPadding ? 'sm:pt-12' : ''}
        ${isVisible && isAnimatingIn ? (position === 'center' ? 'animate-scaleIn' : 'animate-slide-up') : ''}
        ${!isVisible && !isClosingDrag && !isAnimatingIn ? (position === 'center' ? 'animate-scale-out' : 'animate-slide-down') : ''}
        ${!isVisible && isAnimatingIn ? 'opacity-0' : ''}
        `}
        style={{ 
            transform: (isVisible && !isAnimatingIn && position !== 'center') || isClosingDrag ? `translateY(${dragOffset}px)` : undefined, 
            transition: isDragging ? 'none' : 'transform 0.3s ease-out' 
        }}
        onTouchStart={position !== 'center' ? handleTouchStart : undefined}
        onTouchMove={position !== 'center' ? handleTouchMove : undefined}
        onTouchEnd={position !== 'center' ? handleTouchEnd : undefined}
      >
         {/* Close Button (Desktop/Web only) */}
         <button 
            onClick={onClose}
            className={`hidden sm:block absolute text-gray-500 hover:text-gray-700 z-10 transition-transform active:scale-95`}
            style={{
              top: noPadding ? 'clamp(20px, 5vw, 28px)' : 'clamp(12px, 3vw, 16px)',
              right: noPadding ? 'clamp(20px, 5vw, 28px)' : 'clamp(12px, 3vw, 16px)',
              padding: 'clamp(6px, 1.5vw, 10px)'
            }}
         >
            <svg 
              width="32" 
              height="32" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              style={{
                width: 'clamp(28px, 7vw, 36px)',
                height: 'clamp(28px, 7vw, 36px)'
              }}
            >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
         </button>

         {/* Close handle (Mobile only) */}
         {!noPadding && (
            <div className="w-full h-8 flex items-center justify-center pt-3 pb-1 sm:hidden">
               <div className="w-10 h-1 bg-gray-300 rounded-full" />
            </div>
         )}
        {children}
      </div>
    </div>,
    document.getElementById('root')
  );
};

export default Modal;
