import { useNavigate } from 'react-router-dom';
import Typography from '../components/ui/Typography';
import AnimatedContent from '../components/animatedComponents/AnimatedContent';

const ClientIngress = () => {
    const navigate = useNavigate();

    const handleRegister = () => {
        // Here we would typically update state or call an API
        alert("Ingreso registrado con éxito");
        navigate('/');
    };

    return (
        <div className="flex flex-col h-full bg-[#CBE4EE] relative">
            {/* Background simulation of HomeInstructor */}
            <div className="absolute inset-0 bg-[#F5F2EF] mt-16 rounded-t-[35px] opacity-40"></div>

            {/* Modal Overlay Effect */}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center p-6 z-50 overflow-hidden">
                <AnimatedContent
                    distance={100}
                    direction="vertical"
                    config={{ duration: 0.6, ease: 'power3.out' }}
                    className="w-full max-w-[400px] bg-white rounded-[30px] overflow-hidden shadow-2xl relative"
                >
                    {/* Close Button */}
                    <button 
                        onClick={() => navigate('/')}
                        className="absolute top-4 right-4 p-2 text-gray-400 hover:text-black transition-colors"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>

                    <div className="pt-10 pb-6 px-8 flex flex-col items-center">
                        <Typography variant="h2" className="text-[#2F4156] text-[22px] font-medium mb-10">
                            Datos de cliente
                        </Typography>

                        <div className="w-full space-y-6 mb-8">
                            <div className="flex flex-col">
                                <span className="text-gray-400 text-[13px] mb-1">Nombre</span>
                                <span className="text-[#2F4156] text-[17px] font-bold">Rubén Aguirre Vilanova</span>
                            </div>

                            <div className="flex flex-col">
                                <span className="text-gray-400 text-[13px] mb-1">Clase:</span>
                                <span className="text-[#2F4156] text-[17px] font-medium">Full Body</span>
                            </div>

                            <div className="flex w-full">
                                <div className="flex-1 flex flex-col">
                                    <span className="text-gray-400 text-[13px] mb-1">Fecha</span>
                                    <span className="text-[#2F4156] text-[16px] font-bold">26/02/2026</span>
                                </div>
                                <div className="flex-1 flex flex-col">
                                    <span className="text-gray-400 text-[13px] mb-1">Hora:</span>
                                    <span className="text-[#2F4156] text-[16px] font-medium">9:00pm - 12:00m</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Status Banner */}
                    <div className="bg-[#2F4156] py-3 w-full flex justify-center border-b border-white/10 uppercase font-bold tracking-widest text-[13px] text-white">
                        INGRESO HABILITADO
                    </div>

                    {/* Ingress Info Section */}
                    <div className="bg-[#CBE4EE] py-5 px-8 flex flex-col items-center">
                        <span className="text-[#2F4156] text-[19px] font-bold mb-1 text-center">Cupos reservados (1)</span>
                        <span className="text-[#2F4156] text-[14px] font-medium text-center">Disponibles 0</span>
                    </div>

                    {/* Main Action Button */}
                    <div className="p-8 bg-white">
                        <button 
                            onClick={handleRegister}
                            className="w-full bg-black text-white rounded-full py-4 font-bold text-[15px] tracking-widest active:scale-95 transition-transform"
                        >
                            REGISTRAR INGRESO
                        </button>
                    </div>
                </AnimatedContent>
            </div>
        </div>
    );
};

export default ClientIngress;
