import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import BottomNav from './BottomNav';
import QrModal from '../modals/QrModal';
import IconButton from '../ui/IconButton';

const AppLayout = () => {
  const [isQrOpen, setIsQrOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Define background colors for different routes
  const getBackgroundColor = () => {
    const userRole = localStorage.getItem('userRole');
    const routeColors = {
      '/': userRole === 'instructor' ? '#CBE4EE' : '#F5F2EF',
      '/reservas': '#CBE4EE',
      '/paquetes': '#CBE4EE',
      '/mi-cuenta': '#CBE4EE',
      '/reserva-confirmada': '#A8E6CF', // Verde para página de confirmación
    };
    
    // Check if it's a notification or reservation detail route
    if (location.pathname.startsWith('/notificaciones') || location.pathname.startsWith('/reserva/')) {
      return '#CBE4EE';
    }
    
    return routeColors[location.pathname] || (userRole === 'instructor' ? '#CBE4EE' : '#F5F2EF');
  };

  const isConfirmationPage = location.pathname === '/reserva-confirmada';
  const isScannerPage = location.pathname === '/scanner-instructor';
  const userRole = localStorage.getItem('userRole');
  const isInstructorHome = location.pathname === '/' && userRole === 'instructor';

  return (
    <div 
      className="flex flex-col h-full w-full relative" 
      style={{ 
        transform: 'translate(0)',
        backgroundColor: getBackgroundColor()
      }}
    >
      {!isConfirmationPage && !isScannerPage && <Navbar />}
      <main className="flex-1 overflow-y-auto overflow-x-hidden relative">
        <Outlet />
      </main>
      {!isConfirmationPage && !isInstructorHome && !isScannerPage && (
        <BottomNav 
          onQrClick={() => {
            const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
            if (!isAuthenticated) {
              navigate('/login');
            } else {
              setIsQrOpen(true);
            }
          }} 
        />
      )}
      <QrModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />
    </div>
  );
};

export default AppLayout;
