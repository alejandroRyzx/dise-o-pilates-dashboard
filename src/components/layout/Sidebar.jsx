import { useLocation, useNavigate } from 'react-router-dom'
import React from 'react'
import Logo from '../../assets/logos/logodash.png'
import IconResumen from '../../assets/icons/ic_sharp-dashboard.svg'
import IconReservas from '../../assets/icons/fe_calendar.svg'
import IconVentas from '../../assets/icons/uil_bill.svg'
import IconHorarios from '../../assets/icons/ix_clock.svg'
import IconEspera from '../../assets/icons/cuida_users-outline.svg'
import IconPaquetes from '../../assets/icons/mdi_star-cog-outline.svg'
import IconAjustes from '../../assets/icons/icon-park_setting-config.svg'

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    { name: 'Resumen', icon: IconResumen, path: '/dashboard' },
    { name: 'Reservas', icon: IconReservas, path: '/reservas' },
    { name: 'Ventas', icon: IconVentas, path: '/ventas' },
    { name: 'Horarios de clases', icon: IconHorarios, path: '/horarios' },
    { name: 'Listas de espera', icon: IconEspera, path: '/listas-espera' },
    { name: 'Paquetes', icon: IconPaquetes, path: '/paquetes' },
    { name: 'Ajustes', icon: IconAjustes, path: '/ajustes' },
  ]

  const handleNavigation = (path) => {
    navigate(path)
    if (window.innerWidth < 768 && onClose) {
      onClose()
    }
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={onClose}
        />
      )}
      
      <div className={`w-[280px] h-screen bg-white shadow-md flex flex-col font-roboto border-r border-gray-100 flex-shrink-0 z-40 fixed md:relative transition-transform duration-300 transform md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-8 flex justify-center">
          <img src={Logo} alt="Wave Pilates" style={{ width: '280px', height: 'auto' }} />
        </div>

        <nav className="flex-1 px-4 mt-6">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path
              
              return (
                <li key={item.name}>
                  <button 
                    onClick={() => handleNavigation(item.path)}
                    className={`w-full flex items-center px-4 py-4 rounded-md transition-colors text-sm font-medium tracking-wide
                      ${isActive 
                        ? 'bg-[#477C91] text-white shadow-sm' 
                        : 'text-gray-600 hover:bg-gray-100'
                      }`}
                  >
                    {/* Icon wrapper to ensure consistent sizing/coloring */}
                    <div className={`w-5 h-5 mr-4 flex items-center justify-center ${isActive ? 'text-white' : 'text-gray-500'}`}>
                       <img 
                            src={item.icon} 
                            alt="" 
                            className={`w-full h-full object-contain ${isActive ? 'brightness-0 invert' : 'brightness-0 opacity-70'}`}  
                       />
                    </div>
                    {item.name}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </>
  )
}

export default Sidebar
