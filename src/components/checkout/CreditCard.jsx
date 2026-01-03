import { useMemo } from 'react';
import CardCheckBg from '../../assets/images/card-check.svg';
import MastercardIcon from '../../assets/icons/mastercard.svg';

const CreditCard = ({ cardNumber, cardHolder, expiry, cvc, isFlipped }) => {
  const formattedNumber = useMemo(() => {
    if (!cardNumber) return '•••• •••• •••• ••••';
    const num = cardNumber.replace(/\D/g, '').padEnd(16, '•');
    return num.match(/.{1,4}/g).join(' ');
  }, [cardNumber]);

  const formattedHolder = useMemo(() => {
    return cardHolder || 'NOMBRE APELLIDO';
  }, [cardHolder]);

  const formattedExpiry = useMemo(() => {
    if (!expiry) return 'MM/YY';
    return expiry;
  }, [expiry]);

  return (
    <div className="perspective-1000 w-full h-[220px] relative cursor-pointer group">
      <div className={`w-full h-full transition-all duration-500 preserve-3d relative ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* Front */}
        <div className="absolute inset-0 backface-hidden w-full h-full rounded-[24px] shadow-2xl overflow-hidden">
            {/* Background Image */}
            <img 
                src={CardCheckBg} 
                alt="Card Background" 
                className="absolute inset-0 w-full h-full object-cover" 
            />
            
            {/* Glossy Overlay/Noise (Optional) */}
            <div className="absolute inset-0 bg-black/5 z-0" />

            {/* Content Container */}
            <div className="relative z-10 h-full flex flex-col justify-between p-6">
                {/* Top Row: Logo Only (Right Aligned) */}
                <div className="flex justify-end items-start">
                    <img src={MastercardIcon} alt="Mastercard" className="w-12 h-auto drop-shadow-sm -mt-1 mr-[-5px]" />
                </div>

                {/* Middle: Number */}
                <div className="mt-2">
                    <p className="text-white text-[24px] font-mono tracking-widest drop-shadow-md text-shadow">
                        {formattedNumber}
                    </p>
                </div>

                {/* Bottom: Details */}
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-white/80 text-[10px] font-bold uppercase tracking-wider mb-0.5 drop-shadow-sm">Titular</p>
                        <p className="text-white text-[14px] font-medium tracking-wide uppercase truncate max-w-[200px] drop-shadow-md">
                            {formattedHolder}
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-white/80 text-[10px] font-bold uppercase tracking-wider mb-0.5 drop-shadow-sm">Expira</p>
                        <p className="text-white text-[14px] font-medium tracking-wide drop-shadow-md">
                            {formattedExpiry}
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 w-full h-full bg-[#477C91] rounded-[24px] shadow-2xl overflow-hidden border border-[#597C8E]/30">
             {/* Magnetic Strip */}
             <div className="w-full h-12 bg-black/80 mt-6 relative z-10" />

             {/* CVC Section */}
             <div className="px-6 mt-6 relative z-10">
                 <p className="text-right text-white/80 text-[10px] font-bold uppercase tracking-wider mb-1 mr-2">CVC</p>
                 <div className="w-full h-10 bg-white/90 rounded-md flex items-center justify-end px-4">
                     <p className="text-gray-800 font-mono text-lg tracking-widest">{cvc || '•••'}</p>
                 </div>
             </div>

             {/* Hologram/Decor */}
             <div className="absolute bottom-6 right-6 opacity-30 z-10">
                 <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1">
                     <circle cx="12" cy="12" r="10" />
                     <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                     <path d="M2 12h20" />
                 </svg>
             </div>
        </div>
      </div>
    </div>
  );
};

export default CreditCard;
