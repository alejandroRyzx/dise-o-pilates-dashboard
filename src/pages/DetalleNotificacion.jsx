import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Typography from '../components/ui/Typography';

const DetalleNotificacion = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Mock data - en producción vendría de una API o estado global
  const notifications = {
    1: {
      title: 'Clases especiales de fin de semana',
      content: `Les informamos que este fin de semana contaremos con clases especiales para todas las edades. Les informamos que este fin de semana contaremos con clases especiales para todas las edades.

Les informamos que este fin de semana contaremos con clases especiales para todas las edades. Les informamos que este fin de semana contaremos con clases especiales para todas las edades.`
    },
    2: {
      title: 'Cierre por mantenimiento de equipo',
      content: `Para ofrecer un mejor servicio estaremos dando servicio de mantenimiento a nuestro equipo.

Les informamos que este fin de semana contaremos con clases especiales para todas las edades. Les informamos que este fin de semana contaremos con clases especiales para todas las edades.`
    }
  };

  const notification = notifications[id] || notifications[1];

  return (
    <div className={`flex flex-col h-full bg-[#CBE4EE] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Header */}
      <div className="px-6 pt-0 pb-6 bg-[#CBE4EE]">
        <div className="flex items-center justify-between">
          <span className="text-[#2F4156] text-[14px] font-medium">Detalle de noticia</span>
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2F4156" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 pb-24 overflow-y-auto bg-[#F5F2EF] rounded-t-[35px] pt-6">
        {/* Title */}
        <h1 className="text-[#2F4156] text-[24px] font-bold mb-6 leading-tight">
          {notification.title}
        </h1>

        {/* Content */}
        <div className="text-[#2F4156] text-[16px] font-normal leading-relaxed whitespace-pre-line">
          {notification.content}
        </div>
      </div>
    </div>
  );
};

export default DetalleNotificacion;
