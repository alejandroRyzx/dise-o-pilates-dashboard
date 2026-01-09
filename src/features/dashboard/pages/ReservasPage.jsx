import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import IconSemana from '../../../assets/icons/calendarionaranjasvg.svg'
import IconHorarios from '../../../assets/icons/clockyellow.svg'
import IconCupos from '../../../assets/icons/date.svg'
import IconReservasTotales from '../../../assets/icons/aprobado.svg' 
import IconUsuario from '../../../assets/icons/usuarios.svg' 
import IconRelojArena from '../../../assets/icons/relojarena.svg' 

// Mock data based on the image
const reservasData = [
    { id: 1, date: '22/02/2025', time: '7:00am - 8:00am', user: 'Josseline Orantes', class: 'Pilates básico', instructor: 'Jessica' },
    { id: 2, date: '22/02/2025', time: '7:00am - 8:00am', user: 'Cristina Hernández', class: 'Pilates básico', instructor: 'Raquel' },
    { id: 3, date: '22/02/2025', time: '7:00am - 8:00am', user: 'Lissette Peña', class: 'Pilates básico', instructor: 'Carolina' },
    { id: 4, date: '22/02/2025', time: '7:00am - 8:00am', user: 'Carolina Vidal', class: 'Pilates básico', instructor: 'Jessica' },
    { id: 5, date: '22/02/2025', time: '7:00am - 8:00am', user: 'Beatriz Vazquez', class: 'Pilates básico', instructor: 'Carolina' },
    { id: 6, date: '22/02/2025', time: '7:00am - 8:00am', user: 'Jessica Pineda', class: 'Pilates básico', instructor: 'Carolina' },
    { id: 7, date: '22/02/2025', time: '7:00am - 8:00am', user: 'Marta Figueroa', class: 'Pilates básico', instructor: 'Carolina' },
    { id: 8, date: '22/02/2025', time: '7:00am - 8:00am', user: 'María Luisa Hernríquez', class: 'Pilates básico', instructor: 'Carolina' },
    { id: 9, date: '22/02/2025', time: '7:00am - 8:00am', user: 'Raquel Orellana', class: 'Pilates básico', instructor: 'Raquel' },
]

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
}

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
}

const FilterDropdown = ({ label }) => (
    <div className="bg-white rounded-md h-[40px] w-[240px] px-4 flex items-center justify-between shadow-sm cursor-pointer border border-gray-100/50">
        <span className="text-[14px] text-gray-700 font-medium">{label}</span>
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L5 5L9 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    </div>
)

const FooterStat = ({ icon, label, value }) => (
    <div className="flex items-center gap-2 text-white/90">
        <div className="w-6 h-6 flex items-center justify-center">
             <img src={icon} alt="" className="w-full h-full object-contain" />
        </div>
        <span className="text-sm font-light tracking-wide uppercase">{label}: <span className="font-bold text-white">{value}</span></span>
    </div>
)

const UserDetailPanel = ({ user, onClose }) => {
    // Mock active reservations for the detail panel
    const activeReservations = [
        { date: '18/02/2026', time: '7:00am - 8:00am' },
        { date: '21/02/2026', time: '9:00am - 10:00am' },
        { date: '22/02/2026', time: '7:00am - 8:00am' },
    ]

    return (
        <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-white shadow-2xl z-50 flex flex-col border-l border-gray-100"
        >
            {/* Header */}
            <div className="pt-8 px-6 pb-4 flex items-center justify-between relative">
                <button onClick={onClose} className="absolute left-6 top-8 text-gray-400 hover:text-gray-600">
                    <div className="w-8 h-8 rounded-full bg-[#477C91] flex items-center justify-center">
                         <svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 1L1 13M1 1L13 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                </button>
                <div className="w-full text-center">
                    <h2 className="text-lg font-medium text-gray-600">Reservas de usuario</h2>
                </div>
            </div>

            <div className="px-8 flex-1 overflow-auto">
                {/* User Card */}
                <div className="mt-6 border border-gray-200 rounded-lg p-3 flex items-center justify-center gap-3 mb-10">
                    <div className="w-6 h-6">
                        {/* Simple user icon outline for this card specifically if needed, or reuse generic */}
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="8" r="4" stroke="#477C91" strokeWidth="1.5"/>
                            <path d="M4 20C4 16 8 16 12 16C16 16 20 16 20 20" stroke="#477C91" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                    </div>
                    <span className="text-gray-700 font-bold text-lg">{user.user}</span>
                </div>

                {/* Active Reservations */}
                <h3 className="text-gray-600 font-bold mb-4">Reservas activas ({activeReservations.length})</h3>
                <div className="border-t border-gray-200">
                    <div className="flex text-xs font-semibold text-gray-400 uppercase py-3">
                        <div className="w-1/2 text-center">Fecha</div>
                        <div className="w-1/2 text-center">Horario</div>
                    </div>
                    <div className="space-y-2">
                        {activeReservations.map((res, idx) => (
                            <div key={idx} className={`flex py-4 rounded-sm ${idx % 2 === 0 ? 'bg-[#F9F4F0]' : 'bg-white'}`}>
                                <div className="w-1/2 text-center text-gray-600 text-sm">{res.date}</div>
                                <div className="w-1/2 text-center text-gray-600 text-sm">{res.time}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Button */}
            <div className="p-8 border-t border-gray-50">
                <button className="w-full bg-[#477C91] text-white py-3 rounded-lg flex items-center justify-center gap-2 font-medium hover:bg-[#3a667a] transition-colors">
                     <div className="w-[22px] h-[22px] flex items-center justify-center">
                        <img src={IconRelojArena} alt="" className="w-full h-full object-contain" />
                     </div>
                    Historial de reservas
                </button>
            </div>
        </motion.div>
    )
}

const ReservasPage = () => {
  const [selectedUser, setSelectedUser] = useState(null)

  return (
    <DashboardLayout>
        <div className="flex flex-col h-full relative">
            
            {/* Main Content Area */}
            <div className="flex-1 px-4 md:px-8 pt-8 pb-20 overflow-auto bg-[#F9F4F0]"> {/* Adjusted px for mobile */}
                
                {/* Title */}
                <h1 className="text-2xl font-bold text-gray-800 mb-8">Reservas recibidas</h1>

                {/* Filters Row */}
                <div className="flex flex-wrap items-center justify-center gap-4 mb-8"> {/* Added flex-wrap */}
                    <FilterDropdown label="Surf City" />
                    <FilterDropdown label="Horario" />
                    <FilterDropdown label="Clase" />
                    <FilterDropdown label="Instructor" />
                </div>

                {/* Table Container */}
                <div className="bg-white rounded-lg shadow-sm overflow-x-auto"> {/* Added overflow-x-auto */}
                    <table className="w-full text-sm min-w-[800px]"> {/* Added min-w to force scroll on small screens */}
                        <thead className="bg-white border-b border-gray-100">
                           {/* ... table headers ... */}
                            <tr>
                                <th className="py-4 font-medium text-gray-500 uppercase text-xs tracking-wider cursor-pointer group text-center">
                                    <div className="flex items-center justify-center gap-1">
                                        Fecha
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                </th>
                                <th className="py-4 font-medium text-gray-500 uppercase text-xs tracking-wider cursor-pointer group text-center">
                                    <div className="flex items-center justify-center gap-1">
                                        Horario
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                </th>
                                <th className="py-4 font-medium text-gray-500 uppercase text-xs tracking-wider cursor-pointer group text-center">
                                    <div className="flex items-center justify-center gap-1">
                                        Usuario 
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                </th>
                                <th className="py-4 font-medium text-gray-500 uppercase text-xs tracking-wider cursor-pointer group text-center">
                                    <div className="flex items-center justify-center gap-1">
                                        Clase
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                </th>
                                <th className="py-4 font-medium text-gray-500 uppercase text-xs tracking-wider cursor-pointer group text-center">
                                    <div className="flex items-center justify-center gap-1">
                                        Instructor
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <motion.tbody 
                            className="divide-y divide-gray-100"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            {reservasData.map((row, idx) => (
                                <motion.tr 
                                    key={row.id} 
                                    variants={itemVariants}
                                    onClick={() => setSelectedUser(row)}
                                    className={`${idx % 2 === 0 ? 'bg-gray-100' : 'bg-white'} hover:bg-gray-50 transition-colors cursor-pointer`}
                                >
                                    <td className="py-4 text-gray-600 text-center">{row.date}</td>
                                    <td className="py-4 text-gray-600 text-center">{row.time}</td>
                                    <td className="py-4 text-gray-700 font-medium">
                                        <div className="w-[190px] mx-auto flex items-center justify-start gap-3">
                                            <div className="w-[22px] h-[22px] flex-shrink-0 flex items-center justify-center">
                                                <img src={IconUsuario} alt="" className="w-full h-full object-contain" />
                                            </div>
                                            <span className="truncate">{row.user}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 text-gray-600 text-center">{row.class}</td>
                                    <td className="py-4 text-gray-600 text-center">{row.instructor}</td>
                                </motion.tr>
                            ))}
                        </motion.tbody>
                    </table>
                </div>
            </div>

           {/* Bottom Dark Footer Bar - Responsive adjustments */}
            <div className="absolute bottom-0 w-full h-[65px] bg-[#373737] flex items-center justify-between z-10 overflow-hidden">
                <div className="flex-1 flex justify-around items-center h-full overflow-x-auto px-4 md:px-0 scrollbar-hide">
                     {/* Added whitespace-nowrap and gap to ensure they stay in line or scroll neatly */}
                    <div className="flex gap-4 md:gap-0 justify-around w-full min-w-[500px]"> 
                        <FooterStat icon={IconSemana} label="Semana" value="28FEB - 7MAR" />
                        <FooterStat icon={IconHorarios} label="Horarios" value="35" />
                        <FooterStat icon={IconReservasTotales} label="Cupos disponibles" value="65" />
                    </div>
                </div>
                <div className="w-[200px] md:w-[284px] h-full bg-[#222222] flex items-center justify-center flex-shrink-0">
                    <FooterStat icon={IconCupos} label="Reservas totales" value="120" />
                </div>
            </div>

            {/* Slide-out User Detail Panel */}
            <AnimatePresence>
                {selectedUser && (
                    <>
                         {/* Backdrop */}
                         <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.2 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedUser(null)}
                            className="fixed inset-0 bg-black z-40"
                        />
                        <UserDetailPanel user={selectedUser} onClose={() => setSelectedUser(null)} />
                    </>
                )}
            </AnimatePresence>

        </div>
    </DashboardLayout>
  )
}

export default ReservasPage
