import Modal from '../ui/Modal';
import Typography from '../ui/Typography';

const QrModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} position="bottom">
      <div className="flex flex-col items-center p-6 pt-2 h-full relative">
        
        {/* QR Code Container */}
        <div className="mt-8 mb-6 relative">
            {/* Corner Markers (Simulated) */}
            <div className="absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 border-black rounded-tl-lg"></div>
            <div className="absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 border-black rounded-tr-lg"></div>
            <div className="absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 border-black rounded-bl-lg"></div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 border-black rounded-br-lg"></div>

            <div className="p-4">
                {/* QR Placeholder - Replace with real QR later */}
               <svg width="180" height="180" viewBox="0 0 24 24" fill="black">
                 <path d="M3 3h6v6H3V3zm2 2v2h2V5H5zM3 15h6v6H3v-6zm2 2v2h2v-2H5zM15 3h6v6h-6V3zm2 2v2h2V5h-2zM7 7h2v2H7V7zm8 0h2v2h-2V7zm-8 4h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-8 4h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z"/>
               </svg>
            </div>
        </div>

        {/* User Info */}
        <div className="text-center mb-8">
            <Typography variant="h3" className="text-xl font-bold text-gray-800">
                Carolina Linares
            </Typography>
            <Typography variant="body1" className="text-gray-500 mt-1 font-medium">
                ID: 234576
            </Typography>
        </div>

        {/* Classes Available Button/Badge */}
        <div className="w-full bg-[#F3F4F6] py-3 rounded-lg text-center mb-4">
            <span className="text-gray-700 font-semibold text-sm">2 clases disponibles</span>
        </div>

      </div>
    </Modal>
  );
};

export default QrModal;
