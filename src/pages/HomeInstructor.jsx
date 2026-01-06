import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Typography from '../components/ui/Typography';
import AnimatedContent from '../components/animatedComponents/AnimatedContent';
import Modal from '../components/ui/Modal';
import QrCodeIcon from '../assets/icons/qr_instructor.svg';

const INGRESS_MODAL_CONFIG = { duration: 0.8, ease: 'power3.inOut' };

const HomeInstructor = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showInvalidQrModal, setShowInvalidQrModal] = useState(false);
  const [ingressStatus, setIngressStatus] = useState('enabled');
  const [isLeaving, setIsLeaving] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    if (location.state?.showIngressModal) {
      if (location.state?.isInvalid) {
          setShowInvalidQrModal(true);
          setShowModal(false);
      } else {
          setIngressStatus(location.state?.status || 'enabled');
          setShowModal(true);
          setShowInvalidQrModal(false);
      }
      
      const timer = setTimeout(() => {
        window.history.replaceState({}, document.title);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  const handleSimulatedScan = () => {
    if (isSimulating) return;
    
    setIsSimulating(true);
    setIsLeaving(true);

    setTimeout(() => {
        // Toggle only between valid (enabled) and invalid QR (red modal)
        if (showModal || ingressStatus === 'enabled') {
            setShowModal(false);
            setShowInvalidQrModal(true);
            setIngressStatus('enabled'); // prep next
        } else {
            setShowInvalidQrModal(false);
            setShowModal(true);
            setIngressStatus('enabled');
        }
        setIsLeaving(false);
        setIsSimulating(false);
    }, 1000);
  };

  useEffect(() => {
    if (showModal || showInvalidQrModal || showConfirmModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showModal, showInvalidQrModal, showConfirmModal]);


  const handleRegister = () => {
      if (ingressStatus === 'enabled') {
          setShowConfirmModal(true);
      }
  };

  const handleFinalConfirm = () => {
      alert("Ingreso registrado con éxito");
      setShowConfirmModal(false);
      setShowModal(false);
  };

  return (
    <div className={`flex flex-col h-full bg-[#CBE4EE] relative overflow-hidden transition-all duration-700 ease-in-out ${isLeaving ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`} style={{ touchAction: 'manipulation' }}>
      {/* Top Spacer for the blue area where the Navbar hamburger resides */}
      <div className="h-4"></div>

      <AnimatedContent
        distance={showModal || showInvalidQrModal || isSimulating ? 0 : 40}
        direction="vertical"
        reverse={false}
        config={{ duration: 0.8, ease: 'power3.out' }}
        initialOpacity={0}
        animateOpacity={true}
        scale={1}
        threshold={0.1}
        className="flex-1 bg-[#F5F2EF] rounded-t-[35px] pt-8 overflow-y-auto pb-24 shadow-2xl"
      >
        <div className="flex flex-col items-center w-full">
            <Typography variant="h2" className="text-[#2F4156] text-[22px] font-bold mb-6 tracking-tight px-8">
                Registro de ingresos
            </Typography>
            
            {/* Full width divider line */}
            <div className="w-full h-[1px] bg-gray-200 mb-10"></div>

            <div className="px-8 w-full flex flex-col items-center max-w-[440px]">
                <div 
                    onClick={handleSimulatedScan}
                    className="w-full max-w-[240px] bg-white rounded-[30px] p-10 mb-10 shadow-lg shadow-black/5 flex items-center justify-center aspect-square cursor-pointer active:scale-95 transition-transform"
                >
                    {/* Real SVG QR Icon qr_instructor */}
                    <img 
                      src={QrCodeIcon} 
                      alt="QR Code" 
                      className="w-[85%] h-[85%] object-contain opacity-[0.9]"
                      style={{ filter: 'brightness(0)' }} 
                    />
                </div>

                <button 
                  onClick={() => navigate('/scanner-instructor')}
                  className="w-full bg-black text-white rounded-full py-4 flex items-center justify-center gap-3 mb-8 active:scale-[0.98] transition-all shadow-lg hover:bg-gray-900 font-bold uppercase tracking-widest text-[15px]"
                >
                    <img 
                        src={QrCodeIcon} 
                        alt="" 
                        className="w-6 h-6" 
                        style={{ filter: 'invert(87%) sepia(13%) saturate(1001%) hue-rotate(167deg) brightness(95%) contrast(88%)' }}
                    />
                    ESCANEAR QR
                </button>

                <p className="text-[#597C8E] text-[13px] text-center mb-16 w-full max-w-[340px] leading-relaxed font-medium flex flex-col items-center">
                    <span className="whitespace-nowrap">Asegúrate de acercar el teléfono de lectura para</span>
                    <span className="whitespace-nowrap">que el código pueda ser escaneado.</span>
                </p>

                {/* Clientes Ingresados Card */}
                <div className="w-full bg-[#F5F2EF] border border-gray-400 rounded-[15px] flex overflow-hidden">
                    <div className="flex-1 p-5 flex flex-col justify-center border-r border-gray-400">
                        <span className="text-[#2F4156] text-[15px] font-bold">Clientes ingresados</span>
                        <span className="text-gray-400 text-[12px] mt-1">26/02/2026</span>
                    </div>
                    <div className="w-24 flex items-center justify-center p-5">
                        <span className="text-[#2F4156] text-[32px] font-bold">6</span>
                    </div>
                </div>
            </div>
        </div>
      </AnimatedContent>

      {/* Client Ingress Modal (Bottom Sheet) */}
      {showModal && (
        <div className="absolute inset-0 bg-black/60 flex items-end justify-center z-[100] overflow-hidden backdrop-blur-[2px] transition-opacity duration-500">
            {/* Clickable backdrop to close */}
            <div className="absolute inset-0" onClick={() => setShowModal(false)}></div>
            
            <AnimatedContent
                distance={500}
                direction="vertical"
                config={INGRESS_MODAL_CONFIG}
                className="w-full bg-white rounded-t-[40px] overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.3)] relative z-10"
            >
                {/* Close Button */}
                <button 
                    onClick={() => setShowModal(false)}
                    className="absolute top-2 right-6 p-2 text-gray-400 hover:text-black transition-colors z-20"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>

                <div className="pt-[5px] pb-8 px-10 flex flex-col items-center">
                    <Typography variant="h2" className="text-[#2F4156] text-[20px] font-normal mb-12 mt-10">
                        Datos de cliente
                    </Typography>

                    <div className="w-full space-y-7 mb-10 text-left">
                        <div className="flex flex-col">
                            <span className="text-gray-400 text-[14px] mb-1">Nombre</span>
                            <span className="text-[#2F4156] text-[19px] font-semibold">Rubén Aguirre Vilanova</span>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-gray-400 text-[14px] mb-1">Clase:</span>
                            <span className="text-[#2F4156] text-[18px] font-normal">Full Body</span>
                        </div>

                        <div className="flex w-full">
                            <div className="flex-1 flex flex-col">
                                <span className="text-gray-400 text-[14px] mb-1">Fecha</span>
                                <span className="text-[#2F4156] text-[17px] font-normal">26/02/2026</span>
                            </div>
                            <div className="flex-1 flex flex-col">
                                <span className="text-gray-400 text-[14px] mb-1">Hora:</span>
                                <span className="text-[#2F4156] text-[17px] font-normal">9:00pm - 12:00m</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Status Banner */}
                <div className={`${ingressStatus === 'enabled' ? 'bg-[#2F4156]' : 'bg-[#FF8C8C]'} py-2 w-full flex justify-center border-b border-white/10 uppercase font-semibold tracking-[0.1em] text-[12px] text-white`}>
                    {ingressStatus === 'enabled' ? 'INGRESO HABILITADO' : 'INGRESO NO HABILITADO AÚN'}
                </div>

                {/* Ingress Info Section */}
                <div className={`${ingressStatus === 'enabled' ? 'bg-[#A1CFE1]' : 'bg-[#FFE4E4]'} py-4 px-10 flex flex-col items-center`}>
                    <span className="text-[#2F4156] text-[20px] font-normal mb-1 text-center">Cupos reservados (1)</span>
                    <span className="text-[#2F4156] text-[15px] font-medium text-center opacity-70">Disponibles 0</span>
                </div>

                {/* Main Action Button */}
                <div className="p-8 pb-10 bg-white flex justify-center">
                    <button 
                        onClick={handleRegister}
                        disabled={ingressStatus !== 'enabled'}
                        className={`w-[231px] h-[45px] ${ingressStatus === 'enabled' ? 'bg-black' : 'bg-[#DCDCDC] cursor-not-allowed'} text-white rounded-full font-semibold text-[13px] tracking-widest active:scale-95 transition-transform flex items-center justify-center uppercase`}
                    >
                        REGISTRAR INGRESO
                    </button>
                </div>
            </AnimatedContent>
        </div>
      )}

      {/* Verification Confirmation Modal */}
      <Modal 
        isOpen={showConfirmModal} 
        onClose={() => setShowConfirmModal(false)}
        position="center"
        noPadding
      >
        <div className="p-6 pt-12 pb-8 flex flex-col items-center relative text-center">
            {/* Close Button (X) */}
            <button 
                onClick={() => setShowConfirmModal(false)}
                className="absolute top-4 right-6 p-2 text-gray-400 hover:text-black transition-colors"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>

            <h3 className="text-[#2F4156] text-[18px] font-bold text-center mb-2">
                Verificar ingreso
            </h3>
            
            <p className="text-[#2F4156] text-[14px] text-center mb-6 px-4">
                ¿Deseas confirmar el ingreso de este cliente?
            </p>

            <button 
                onClick={handleFinalConfirm}
                className="w-full h-[50px] rounded-full bg-[#2F4156] hover:bg-[#1F2D3D] text-white mb-3 font-semibold text-[15px] transition-colors"
            >
                CONFIRMAR INGRESO
            </button>
            
            <button 
                onClick={() => setShowConfirmModal(false)}
                className="w-full h-[50px] rounded-full text-[#2F4156] font-medium hover:bg-gray-50 transition-colors text-[15px]"
            >
                No, volver
            </button>
        </div>
      </Modal>

      {/* Invalid QR Modal (Bottom Sheet) */}
      {showInvalidQrModal && (
        <div className="absolute inset-0 bg-black/60 flex items-end justify-center z-[100] overflow-hidden backdrop-blur-[2px] transition-opacity duration-500">
            {/* Clickable backdrop to close */}
            <div className="absolute inset-0" onClick={() => setShowInvalidQrModal(false)}></div>
            
            <AnimatedContent
                distance={500}
                direction="vertical"
                config={INGRESS_MODAL_CONFIG}
                className="w-full bg-white rounded-t-[40px] overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.3)] relative z-10"
            >
                {/* Close Button */}
                <button 
                    onClick={() => setShowInvalidQrModal(false)}
                    className="absolute top-2 right-6 p-2 text-gray-400 hover:text-black transition-colors z-20"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>

                <div className="pt-12 pb-10 px-10 flex flex-col items-center">
                    {/* Invalid QR Icon Overlay */}
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 relative">
                        <img 
                            src={QrCodeIcon} 
                            alt="QR Code" 
                            className="w-10 h-10 opacity-30"
                            style={{ filter: 'brightness(0)' }} 
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-white rounded-full p-1 translate-x-4 translate-y-4 shadow-sm border border-gray-100">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2F4156" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <h3 className="text-[#FF4D4D] text-[22px] font-bold text-center mb-6 leading-tight">
                        Código QR no válido
                    </h3>
                    
                    <div className="w-full space-y-4 mb-10">
                        <p className="text-[#2F4156] text-[14px] text-left font-semibold">
                            Un código no puede ser válido por dos razones:
                        </p>
                        <ul className="text-[#2F4156] text-[14px] text-left space-y-2 list-decimal px-5">
                            <li>El evento o experiencia ya paso</li>
                            <li>El código no es autentico</li>
                        </ul>
                    </div>

                    <button 
                        onClick={() => setShowInvalidQrModal(false)}
                        className="w-[231px] h-[45px] bg-black text-white rounded-full font-bold text-[13px] tracking-[0.2em] transition-transform active:scale-95 uppercase flex items-center justify-center"
                    >
                        REGRESAR
                    </button>
                </div>
            </AnimatedContent>
        </div>
      )}
    </div>
  );
};

export default HomeInstructor;
