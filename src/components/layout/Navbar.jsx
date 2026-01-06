import { Link, useLocation } from 'react-router-dom';
import HamburgerMenu from './HamburgerMenu';
import IconButton from '../ui/IconButton';

const Navbar = () => {
  const location = useLocation();
  const userRole = localStorage.getItem('userRole');
  const isBlueHeader = ['/reservas', '/paquetes', '/mi-cuenta'].includes(location.pathname) || 
                       location.pathname.startsWith('/notificaciones') ||
                       location.pathname.startsWith('/reserva') ||
                       (location.pathname === '/' && userRole === 'instructor');

  return (
    <header className={`h-16 px-6 flex items-center justify-between sticky top-0 z-50 text-pilates-dark transition-all duration-300 ${isBlueHeader ? 'bg-[#CBE4EE]' : 'bg-pilates-background'}`}>
      <HamburgerMenu />
      
      {/* Spacer or potentially a small logo if scrolled */}
      <div className="flex-1"></div>
      
      <Link to="/notificaciones">
        <IconButton className="text-pilates-dark relative hover:bg-black/5">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-pilates-background"></span>
        </IconButton>
      </Link>
    </header>
  );
};
export default Navbar;
