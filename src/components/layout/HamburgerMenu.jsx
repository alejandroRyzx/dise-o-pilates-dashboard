import { Link } from 'react-router-dom';
import StaggeredMenu from '../animatedComponents/StaggeredMenu';
import LogoPilates from '../../assets/Logo/Logo_pilates.svg';

const HamburgerMenu = () => {
  const InfoIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
  );

  const HelpIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
      <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>
  );

  const ShieldIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      <path d="m9 12 2 2 4-4"></path>
    </svg>
  );

  const items = [
    { label: 'Acerca de Wave Pilates', link: '/about', icon: <InfoIcon /> },
    { label: 'Atención al cliente', link: '/support', icon: <HelpIcon /> },
    { label: 'Términos y Condiciones', link: '/terms', icon: <ShieldIcon /> },
  ];

  const UserIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );

  const mobileClasses = "w-full max-w-[380px]";
  const webClasses = "md:max-w-[330px]";
  const commonClasses = "flex items-center justify-center gap-3 py-3 px-6 rounded-full border border-gray-400 text-gray-700 hover:bg-gray-50 transition-colors group";

  return (
    <div className="w-12 h-12 relative z-50">
      <StaggeredMenu 
        items={items}
        logoUrl={LogoPilates}
        position="left"
        menuButtonColor="#2F4156"
        accentColor="#597C8E"
        isFixed={true}
        className="top-0 left-0"
      >
        {/* Login Button passed as children */}
        <Link 
            to="/login" 
            className={`${mobileClasses} ${webClasses} ${commonClasses}`}
        >
            <UserIcon />
            <span className="font-medium">Iniciar sesión</span>
        </Link>
      </StaggeredMenu>
    </div>
  );
};

export default HamburgerMenu;


