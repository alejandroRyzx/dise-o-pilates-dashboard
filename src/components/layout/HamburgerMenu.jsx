import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import StaggeredMenu from '../animatedComponents/StaggeredMenu';
import LogoPilates from '../../assets/Logo/Logo_pilates.svg';

const HamburgerMenu = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    isAuthenticated: false,
    userName: '',
    userRole: '',
    userPhoto: ''
  });

  const refreshUser = () => {
    setUser({
      isAuthenticated: localStorage.getItem('isAuthenticated') === 'true',
      userName: localStorage.getItem('userName') || '',
      userRole: localStorage.getItem('userRole') || '',
      userPhoto: localStorage.getItem('userPhoto') || ''
    });
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userName');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userPhoto');
    localStorage.removeItem('userEmail');
    setUser({ isAuthenticated: false, userName: '', userRole: '', userPhoto: '' });
    navigate('/login');
  };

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
    <div className="w-12 h-12 relative z-[99]">
      <StaggeredMenu 
        items={items}
        logoUrl={LogoPilates}
        position="left"
        onMenuOpen={refreshUser}
        menuButtonColor="#2F4156"
        accentColor="#597C8E"
        isFixed={true}
        className="top-0 left-0"
        extraContent={user.isAuthenticated ? (
            <button 
                onClick={handleLogout}
                className={`${commonClasses} bg-white border-red-200 text-red-500 hover:bg-red-50 w-full mb-16`}
            >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                <span className="font-medium">Cerrar sesión</span>
            </button>
        ) : null}
      >
        {/* User Status Section */}
        {user.isAuthenticated ? (
            <div className="flex flex-col gap-4 w-full">
                <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-[20px] border border-gray-100 w-full shadow-sm">
                    {user.userPhoto ? (
                        <img 
                            src={user.userPhoto} 
                            alt="Profile" 
                            className="w-12 h-12 rounded-full object-cover shrink-0 border border-gray-200"
                        />
                    ) : (
                        <div className="w-12 h-12 bg-[#CBE4EE] rounded-full flex items-center justify-center text-[#2F4156] shrink-0">
                            <UserIcon />
                        </div>
                    )}
                    <div className="flex flex-col overflow-hidden">
                        <span className="text-[12px] text-gray-500 font-bold uppercase tracking-wider">
                            {user.userRole === 'instructor' ? 'Panel Instructor' : 'Mi Perfil'}
                        </span>
                        <span className="text-[17px] text-[#2F4156] font-bold truncate">
                            {user.userRole === 'instructor' ? `Instructor ${user.userName}` : user.userName}
                        </span>
                    </div>
                </div>
            </div>
        ) : (
            <Link 
                to="/login" 
                className={`${mobileClasses} ${webClasses} ${commonClasses}`}
            >
                <UserIcon />
                <span className="font-medium">Iniciar sesión</span>
            </Link>
        )}
      </StaggeredMenu>
    </div>
  );
};

export default HamburgerMenu;
