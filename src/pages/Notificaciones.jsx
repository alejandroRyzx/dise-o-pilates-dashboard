import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Typography from '../components/ui/Typography';
import StaggeredList from '../components/animatedComponents/StaggeredList';
import NotificationIcon from '../assets/icons/mynaui_notification-solid.svg';

const NotificationCard = ({ category, time, title, description, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-[20px] p-4 mb-4 shadow-sm cursor-pointer hover:bg-gray-50 transition-colors active:scale-[0.99]"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-[#2F4156] text-[12px] font-medium">{category}</span>
        <span className="text-[#9CA3AF] text-[12px] font-normal">{time}</span>
      </div>

      {/* Content */}
      <div className="flex gap-3">
        {/* Icon */}
        <div className="shrink-0 mt-1">
          <img src={NotificationIcon} alt="Notification" className="w-5 h-5" />
        </div>

        {/* Text */}
        <div className="flex-1">
          <h3 className="text-[#2F4156] text-[16px] font-bold mb-1 leading-tight">{title}</h3>
          <p className="text-[#9CA3AF] text-[14px] font-normal leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
};

const Notificaciones = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const notifications = [
    {
      id: 1,
      category: 'Novedades',
      time: '23 min',
      title: 'Clases especiales de fin de semana',
      description: 'Les informamos que este fin de semana contaremos con clases especiales para todas las edades.'
    },
    {
      id: 2,
      category: 'Noticias',
      time: '2 días',
      title: 'Cierre por mantenimiento de equipo',
      description: 'Para ofrecer un mejor servicio estaremos dando servicio de mantenimiento a nuestro equipo.'
    }
  ];

  return (
    <div className={`flex flex-col h-full bg-[#CBE4EE] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Header */}
      <div className="px-6 pt-0 pb-6 md:pt-4 md:pb-10">
        <div className="flex items-center justify-center relative h-10">
          {/* Back Button - Absolute Left */}
          <button 
            onClick={() => navigate(-1)}
            className="absolute left-0 w-10 h-10 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2F4156" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
          </button>
          
          {/* Centered Title */}
          <Typography variant="h1" className="text-[#2F4156] text-[24px] font-bold">
            Notificaciones
          </Typography>
        </div>
      </div>

      {/* Content Sheet */}
      <div className="flex-1 bg-[#F5F2EF] rounded-t-[35px] px-6 pt-6 md:pt-8 overflow-y-auto">
        <StaggeredList className="pb-24" delay={0.1}>
          {notifications.map((notification) => (
            <NotificationCard 
              key={notification.id}
              {...notification}
              onClick={() => navigate(`/notificaciones/${notification.id}`)}
            />
          ))}
        </StaggeredList>
      </div>
    </div>
  );
};

export default Notificaciones;
