import React from 'react'
import UserIcon from '../../assets/icons/hugeicons_user-ai.svg'

const Header = ({ onToggleSidebar }) => {
  const dateOptions = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  const currentDate = new Date().toLocaleDateString('es-ES', dateOptions);
  
  // Capitalize first letter
  const formattedDate = currentDate.charAt(0).toUpperCase() + currentDate.slice(1);

  return (
    <header className="h-16 w-full bg-[#477C91] flex items-center justify-between px-4 md:px-8 text-white flex-shrink-0 relative">
      <div className="flex items-center">
        <button onClick={onToggleSidebar} className="md:hidden mr-4 text-white hover:text-gray-200 focus:outline-none">
            <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
        </button>
        <h2 className="text-[16px] font-medium tracking-wide">Panel administrativo</h2>
      </div>
      
      {/* Centered Date */}
      <span className="absolute left-1/2 transform -translate-x-1/2 text-[14px] font-light tracking-wide opacity-90">
        {formattedDate}
      </span>
      
      <div className="flex items-center gap-8 mr-8">
        <div className="flex items-center gap-2 cursor-pointer">
          <span className="text-[14px] font-medium">Administrador</span>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L5 5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <img src={UserIcon} alt="Profile" className="w-6 h-6 brightness-0 invert" />
        </div>
      </div>
    </header>
  )
}

export default Header
