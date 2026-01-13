import Modal from '../ui/Modal';
import Typography from '../ui/Typography';
import QrValido from '../../assets/icons/qr.png';

const QrModal = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} position="bottom" fullWidth={true} noPadding={true}>
      <div 
        className="flex flex-col items-center w-full relative"
        style={{
          paddingTop: 'clamp(24px, 6vw, 32px)',
          paddingBottom: 'clamp(32px, 8vw, 40px)',
          paddingLeft: 'clamp(16px, 4vw, 24px)',
          paddingRight: 'clamp(16px, 4vw, 24px)'
        }}
      >
        
        {/* QR Code Container */}
        <div 
          className="mb-6 relative"
          style={{ marginTop: 'clamp(16px, 4vw, 24px)' }}
        >
            <div className="p-0">
                <img 
                    src={QrValido} 
                    alt="Código QR" 
                    className="object-contain"
                    style={{
                      width: 'clamp(240px, 65vw, 300px)',
                      height: 'auto'
                    }}
                />
            </div>
        </div>

        {/* User Info */}
        <div 
          className="text-center"
          style={{ marginBottom: 'clamp(24px, 6vw, 32px)' }}
        >
            <Typography 
              variant="h3" 
              className="text-[#2F4156] font-['Roboto']"
              style={{ 
                fontSize: 'clamp(16px, 4vw, 18px)',
                fontWeight: '400'
              }}
            >
                Carolina Linares
            </Typography>
            <Typography 
              variant="body1" 
              className="text-[#2F4156] font-bold"
              style={{ 
                fontSize: 'clamp(16px, 4vw, 18px)',
                marginTop: 'clamp(4px, 1vw, 8px)'
              }}
            >
                ID: 234576
            </Typography>
        </div>

        {/* Classes Available Button/Badge */}
        <div 
          className="bg-[#EDEDED] text-center shadow-sm"
          style={{
            width: 'clamp(280px, 85%, 340px)',
            padding: 'clamp(12px, 3vw, 16px)',
            borderRadius: 'clamp(10px, 2.5vw, 12px)'
          }}
        >
            <span 
              className="text-[#2F4156] font-semibold"
              style={{ fontSize: 'clamp(16px, 4vw, 18px)' }}
            >
              2 clases disponibles
            </span>
        </div>

      </div>
    </Modal>
  );
};

export default QrModal;
