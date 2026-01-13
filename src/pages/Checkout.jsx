import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import Typography from '../components/ui/Typography';
import Input from '../components/ui/Input';
import CreditCard from '../components/checkout/CreditCard';
import PayCheckIcon from '../assets/icons/pay_check.svg';

const SwipeToPay = ({ onComplete, price }) => {
  const [dragX, setDragX] = useState(0);
  const dragXRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const containerRef = useRef(null);
  const successTriggered = useRef(false);

  const handleStart = (e) => {
    if (isCompleted) return;
    setIsDragging(true);
  };

  const handleMove = (e) => {
    if (!isDragging || isCompleted || !containerRef.current) return;
    
    const containerRect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const offsetX = clientX - containerRect.left;
    const maxDrag = containerRect.width - 56; // 56px is roughly thumb width + padding

    const newX = Math.max(0, Math.min(offsetX - 28, maxDrag)); // Center thumb on finger
    setDragX(newX);
    dragXRef.current = newX;
  };

  const handleEnd = () => {
    if (isCompleted || !containerRef.current) return;
    setIsDragging(false);

    const containerWidth = containerRef.current.getBoundingClientRect().width;
    const maxDrag = containerWidth - 56;
    const threshold = maxDrag * 0.9;

    if (dragXRef.current >= threshold) {
      setDragX(maxDrag);
      dragXRef.current = maxDrag;
      setIsCompleted(true);
      if (!successTriggered.current) {
        successTriggered.current = true;
        onComplete();
      }
    } else {
      setDragX(0); // Snap back
      dragXRef.current = 0;
    }
  };

  // Add global event listeners for drag to handle moving outside the element
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleMove);
      window.addEventListener('touchend', handleEnd);
    } else {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleEnd);
    }
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging]);

  return (
    <div 
      className="w-full h-[64px] bg-[#2F4156] rounded-[32px] relative overflow-hidden select-none shadow-lg shadow-[#2F4156]/20"
      ref={containerRef}
    >
      {/* Track Text */}
      <div 
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isDragging ? 'opacity-50' : 'opacity-100'}`}
      >
        <div className="flex items-center gap-2">
           <span className="text-white/30 text-[14px] font-medium mr-8 animate-pulse">
             &gt;&gt;&gt;
           </span>
           <span className="text-white text-[16px] font-bold tracking-wide">
             Desliza para pagar {price}
           </span>
        </div>
      </div>

      {/* Progress Track (Background Fill) */}
      <div 
        className="absolute left-0 top-0 h-full bg-[#4A6478] rounded-[32px] z-0"
        style={{ 
          width: `${dragX + 56}px`,
          transition: isDragging ? 'none' : 'width 0.3s ease-out' 
        }}
      />

      {/* Thumb / Cart */}
      <div 
        className="absolute top-1 left-1 bottom-1 w-[56px] bg-white rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing z-10 shadow-md"
        style={{ 
          transform: `translateX(${dragX}px)`,
          transition: isDragging ? 'none' : 'transform 0.3s ease-out' 
        }}
        onMouseDown={handleStart}
        onTouchStart={handleStart}
      >
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="#2F4156" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className={`transition-transform duration-300 ${isCompleted ? 'translate-x-[50px] opacity-0' : 'translate-x-0 opacity-100'}`}
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        
        {/* Success Checkmark (appears when completed) */}
        {isCompleted && (
           <svg 
             width="24" 
             height="24" 
             viewBox="0 0 24 24" 
             fill="none" 
             stroke="#2F4156" 
             strokeWidth="3" 
             strokeLinecap="round" 
             strokeLinejoin="round"
             className="absolute animate-in fade-in zoom-in duration-300"
           >
             <polyline points="20 6 9 17 4 12" />
           </svg>
        )}
      </div>
    </div>
  );
};

const Checkout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoaded, setIsLoaded] = useState(false);
  const [step, setStep] = useState(1); // 1 = Details, 2 = Confirmation

  // Card State
  const [cardData, setCardData] = useState({
    number: '',
    holder: '',
    expiry: '',
    cvc: '',
    isFlipped: false
  });

  const { packageData } = location.state || { 
    packageData: { 
      title: 'Clase individual', 
      price: '$15.00', 
      count: 1, 
      label: 'Clase',
      validity: 'Vigencia de 30 días'
    } 
  }; 

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else {
      navigate('/paquetes');
    }
  };

  const handleContinue = () => {
    // Simple validation could be added here
    setStep(2);
  };

  const handlePaymentComplete = () => {
    // Simulate redirection to payment gateway
    setTimeout(() => {
        navigate('/pasarela-pago', { state: { packageData } }); 
    }, 300);
  };

  // Form Handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    // Basic formatting for card number
    if (name === 'number') {
        formattedValue = value.replace(/\D/g, '').slice(0, 16);
    }
    // Basic formatting for expiry
    if (name === 'expiry') {
        formattedValue = value.replace(/\D/g, '').slice(0, 4);
        if (formattedValue.length >= 3) {
            formattedValue = `${formattedValue.slice(0, 2)}/${formattedValue.slice(2)}`;
        }
    }
    // CVC
    if (name === 'cvc') {
        formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }

    setCardData(prev => ({
        ...prev,
        [name]: formattedValue
    }));
  };

  const handleFocus = (field) => {
    setCardData(prev => ({ ...prev, isFlipped: field === 'cvc' }));
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#CBE4EE] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[30%] bg-[#B5D6E5] rounded-b-[40px] z-0" />

      {/* Header */}
      <div className={`px-6 pt-6 pb-2 flex items-center justify-between relative z-10 text-[#2F4156] mb-2 transition-all duration-700 transform ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
        <button 
          onClick={handleBack}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/30 backdrop-blur-sm active:bg-white/50 transition-colors -ml-2"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <Typography variant="h1" className="text-[18px] font-bold absolute left-1/2 transform -translate-x-1/2">
          {step === 1 ? 'Método de Pago' : 'Confirmar compra'}
        </Typography>
        <div className="w-10" />
      </div>

      {/* Main Content Area */}
      <div className={`flex-1 z-10 overflow-y-auto no-scrollbar flex flex-col transition-all duration-500`}>
        
        {/* Step 1: Payment Form */}
        {step === 1 && (
            <div className={`px-6 pb-32 pt-2 animate-in slide-in-from-right duration-500 fade-in`}>
                {/* 3D Credit Card */}
                <div className="mb-8 flex justify-center perspective-1000">
                    <CreditCard 
                        cardNumber={cardData.number}
                        cardHolder={cardData.holder}
                        expiry={cardData.expiry}
                        cvc={cardData.cvc}
                        isFlipped={cardData.isFlipped}
                    />
                </div>

                {/* Form Fields */}
                <div className="bg-white rounded-[24px] p-6 shadow-lg space-y-4">
                    <h3 className="text-[#2F4156] text-[14px] font-bold mb-1">Detalles de la tarjeta</h3>
                    
                    <Input 
                        label="Nombre del titular"
                        name="holder"
                        value={cardData.holder}
                        onChange={handleInputChange}
                        onFocus={() => handleFocus('holder')}
                        placeholder="COMO APARECE EN LA TARJETA"
                        className="!text-[13px] uppercase"
                    />

                    <Input 
                        label="Número de tarjeta"
                        name="number"
                        value={cardData.number}
                        onChange={handleInputChange}
                        onFocus={() => handleFocus('number')}
                        placeholder="0000 0000 0000 0000"
                        className="!text-[13px]"
                        maxLength={19}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <Input 
                            label="Expiración"
                            name="expiry"
                            value={cardData.expiry}
                            onChange={handleInputChange}
                            onFocus={() => handleFocus('expiry')}
                            placeholder="MM/YY"
                            className="!text-[13px]"
                            maxLength={5}
                        />
                        <Input 
                            label="CVC"
                            name="cvc"
                            value={cardData.cvc}
                            onChange={handleInputChange}
                            onFocus={() => handleFocus('cvc')}
                            placeholder="123"
                            type="password"
                            className="!text-[13px]"
                            maxLength={4}
                        />
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                        <input type="checkbox" id="saveCard" className="rounded text-[#2F4156] focus:ring-[#2F4156]" />
                        <label htmlFor="saveCard" className="text-[#597C8E] text-[12px] font-medium">Guardar tarjeta para futuras compras</label>
                    </div>
                </div>
            </div>
        )}

        {/* Step 2: Checkout Ticket (Existing) */}
        {step === 2 && (
            <div className={`px-6 pb-32 flex flex-col justify-center min-h-full animate-in slide-in-from-right duration-500 fade-in`}>
                 <div className="relative bg-white rounded-[24px] shadow-xl overflow-hidden mb-4">
                    
                    {/* Top Part: Summary */}
                    <div className="p-8 pb-10 flex flex-col items-center text-center relative">
                        <div className="w-12 h-1 bg-gray-200 rounded-full mb-6" /> 
                        
                        <h3 className="text-[#597C8E] text-[13px] font-bold tracking-widest uppercase mb-2">Wave Pilates</h3>
                        <h2 className="text-[#2F4156] text-[28px] font-bold leading-tight mb-1">{packageData.title}</h2>
                        <span className="text-[#9CA3AF] text-[14px] font-medium mb-6">Paquete de {packageData.count} {packageData.label}</span>

                        <div className="flex items-baseline justify-center gap-1 mb-2">
                        <span className="text-[#2F4156] text-[48px] font-bold tracking-tight">{packageData.price}</span>
                        </div>
                    </div>

                    {/* Ticket Cutouts & Divider */}
                    <div className="relative w-full h-8 flex items-center justify-center">
                        <div className="absolute left-[-12px] top-1/2 -translate-y-1/2 w-6 h-6 bg-[#CBE4EE] rounded-full" />
                        <div className="absolute right-[-12px] top-1/2 -translate-y-1/2 w-6 h-6 bg-[#CBE4EE] rounded-full" />
                        <div className="w-[80%] border-t-2 border-dashed border-gray-100" />
                    </div>

                    {/* Bottom Part: Details */}
                    <div className="p-8 pt-4 bg-[#FAFAFA]">
                        <div className="space-y-5">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#EBF3F6] flex items-center justify-center shrink-0 text-[#597C8E]">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                </div>
                                <div>
                                <h4 className="text-[#2F4156] text-[14px] font-bold">Vigencia</h4>
                                <p className="text-[#9CA3AF] text-[13px] font-medium leading-snug">{packageData.validity || 'Vigencia de 30 días'}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-[#EBF3F6] flex items-center justify-center shrink-0 text-[#597C8E]">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                                </div>
                                <div>
                                <h4 className="text-[#2F4156] text-[14px] font-bold">Política de cancelación</h4>
                                <p className="text-[#9CA3AF] text-[13px] font-medium leading-snug">Cancela hasta 12 horas antes.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}

      </div>

      {/* Bottom Actions */}
      <div className={`absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-[#CBE4EE] via-[#CBE4EE] to-transparent z-20 transition-all duration-700 delay-300 transform ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        
        {step === 1 ? (
            <button 
                onClick={handleContinue}
                disabled={!cardData.number || !cardData.holder} // Simple validation visual
                className="w-full h-[56px] bg-[#2F4156] rounded-[28px] text-white font-bold text-[16px] shadow-lg shadow-[#2F4156]/20 active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
            >
                Continuar
            </button>
        ) : (
            <>
                <SwipeToPay onComplete={handlePaymentComplete} price={packageData.price} />
                <p className="text-center text-[#597C8E] text-[10px] font-medium mt-3 flex items-center justify-center gap-1.5 opacity-80">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                Pagos seguros y encriptados
                </p>
            </>
        )}
      </div>
    </div>
  );
};

export default Checkout;
