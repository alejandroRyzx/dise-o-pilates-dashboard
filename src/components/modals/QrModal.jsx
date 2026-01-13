import Modal from '../ui/Modal';
import Typography from '../ui/Typography';
import QrValido from '../../assets/icons/qr.png';

const QrModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} position="bottom" fullWidth={true} noPadding={true}>
      <div className="flex flex-col items-center pt-8 pb-10 px-6 h-full relative w-full">
        
        {/* Close Button Mobile */}
        <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 text-gray-800 z-10"
        >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>

        {/* QR Code Container */}
        <div className="mt-6 mb-6 relative">
            <div className="p-0">
                <img 
                    src={QrValido} 
                    alt="Código QR" 
                    className="w-[300px] h-[286px] object-contain"
                />
            </div>
        </div>

        {/* User Info */}
        <div className="text-center mb-8">
            <Typography variant="h3" className="text-[18px] font-[400] font-['Roboto'] text-[#2F4156]">
                Carolina Linares
            </Typography>
            <Typography variant="body1" className="text-[#2F4156] mt-1 font-bold text-[18px]">
                ID: 234576
            </Typography>
        </div>

        {/* Classes Available Button/Badge */}
        <div className="w-[85%] bg-[#EDEDED] py-4 rounded-[12px] text-center shadow-sm">
            <span className="text-[#2F4156] font-semibold text-[18px]">2 clases disponibles</span>
        </div>

      </div>
    </Modal>
  );
};

export default QrModal;
