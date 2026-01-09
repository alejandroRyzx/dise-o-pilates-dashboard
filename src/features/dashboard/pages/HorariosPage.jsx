import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import IconClock from '../../../assets/icons/ix_clock.svg'
import IconUser from '../../../assets/icons/user.svg'
import IconCalendar from '../../../assets/icons/fe_calendar.svg' // Reuse or find better
import IconEdit from '../../../assets/icons/mdi_star-cog-outline.svg' // Placeholder for edit if not found, usually pencil. I'll use SVG directly.

// Mock Data
const schedulesData = [
    { id: 1, time: 'De 7:00am a 8:00am', instructor: 'Beatriz Henriquez', recurrence: 'Fecha única', status: 'Activo', reservas: true },
    { id: 2, time: 'De 8:00am a 9:00am', instructor: 'Carolina Medrano', recurrence: 'Repetir semanalmente', status: 'Activo', reservas: true },
    { id: 3, time: 'De 9:00am a 10:00am', instructor: 'Ena López', recurrence: 'Repetir semanalmente', status: 'Inactivo', reservas: false },
    { id: 4, time: 'De 10:00am a 11:00am', instructor: 'Ena López', recurrence: 'Repetir semanalmente', status: 'Inactivo', reservas: false },
    { id: 5, time: 'De 11:00am a 12:00am', instructor: 'Beatriz Henriquez', recurrence: 'Fecha única', status: 'Activo', reservas: true },
    { id: 6, time: 'De 1:00pm a 2:00pm', instructor: 'Carolina Medrano', recurrence: 'Repetir semanalmente', status: 'Activo', reservas: true },
    { id: 7, time: 'De 2:00pm a 3:00pm', instructor: 'Carolina Medrano', recurrence: 'Repetir semanalmente', status: 'Activo', reservas: true },
]

const FilterDropdown = ({ label }) => (
    <div className="bg-white rounded-md h-[40px] px-4 min-w-[160px] flex items-center justify-between shadow-sm cursor-pointer border border-gray-100/50">
        <span className="text-[14px] text-gray-700 font-medium">{label}</span>
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L5 5L9 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    </div>
)

const StatusBadge = ({ status }) => {
    const isActive = status === 'Activo'
    return (
        <span className={`w-[78px] h-[39px] flex items-center justify-center rounded text-xs font-semibold ${isActive ? 'bg-[#ABE57D] text-[#3D5B28]' : 'bg-[#FCA5A5] text-[#7F1D1D]'}`}>
            {status}
        </span>
    )
}

const ToggleView = ({ view, setView }) => (
    <div className="flex items-center gap-2 mb-6">
        <button 
            onClick={() => setView('grid')}
            className={`p-2 rounded ${view === 'grid' ? 'bg-gray-200 text-gray-800' : 'text-gray-400 hover:text-gray-600'}`}
        >
             {/* Grid Icon */}
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
             </svg>
        </button>
        <button 
            onClick={() => setView('list')}
            className={`p-2 rounded ${view === 'list' ? 'bg-gray-200 text-gray-800' : 'text-gray-400 hover:text-gray-600'}`}
        >
            {/* List Icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="8" y1="6" x2="21" y2="6"></line>
                <line x1="8" y1="12" x2="21" y2="12"></line>
                <line x1="8" y1="18" x2="21" y2="18"></line>
                <line x1="3" y1="6" x2="3.01" y2="6"></line>
                <line x1="3" y1="12" x2="3.01" y2="12"></line>
                <line x1="3" y1="18" x2="3.01" y2="18"></line>
            </svg>
        </button>
    </div>
)

const HorariosPage = () => {
    const [view, setView] = useState('grid') // 'grid' | 'list'

    return (
        <DashboardLayout>
             <div className="flex flex-col h-full relative font-roboto">
                <div className="flex-1 px-4 md:px-8 pt-8 pb-20 overflow-auto bg-[#F9F4F0]">
                    
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                        <h1 className="text-2xl font-bold text-gray-800">Administración de horarios</h1>
                        
                        {/* Filters */}
                        <div className="flex flex-wrap gap-4">
                            <FilterDropdown label="Surf City" />
                            <FilterDropdown label="Estatus" />
                            <FilterDropdown label="Instructor" />
                            <FilterDropdown label="Recurrencia" />
                        </div>
                    </div>

                    {/* View Toggle */}
                    <ToggleView view={view} setView={setView} />

                    {/* Content */}
                    <AnimatePresence mode="wait">
                        {view === 'grid' ? (
                            <motion.div 
                                key="grid"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="flex flex-wrap justify-center gap-[21px]"
                            >
                                {/* First 4 items */}
                                {schedulesData.slice(0, 4).map((item) => (
                                    <div key={item.id} className="bg-white rounded-xl shadow-sm relative flex flex-col overflow-hidden hover:shadow-md transition-shadow w-[260px] h-[193px]">
                                        
                                        <div className="p-6 flex-1 relative">
                                            {/* Edit Icon */}
                                            <button className="absolute top-5 right-5 text-gray-400 hover:text-gray-600">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                                </svg>
                                            </button>

                                            <div className="space-y-4 mt-1">
                                                <div className="flex items-center gap-3 text-[15px] text-gray-700 font-normal">
                                                    <div className="w-5 h-5 flex items-center justify-center">
                                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
                                                            <path d="M12 7V12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                                        </svg>
                                                    </div>
                                                    <span>{item.time}</span>
                                                </div>
                                                <div className="flex items-center gap-3 text-[15px] text-gray-700 font-normal">
                                                    <div className="w-5 h-5 flex items-center justify-center">
                                                        <img src={IconUser} alt="" className="w-[18px] h-[18px] opacity-80" />
                                                    </div>
                                                    <span>{item.instructor}</span>
                                                </div>
                                                <div className="flex items-center gap-3 text-[15px] text-gray-700 font-normal">
                                                    <div className="w-5 h-5 flex items-center justify-center">
                                                         {/* Simple calendar/box icon */}
                                                         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                                                            <line x1="16" y1="2" x2="16" y2="6"/>
                                                            <line x1="8" y1="2" x2="8" y2="6"/>
                                                            <line x1="3" y1="10" x2="21" y2="10"/>
                                                         </svg>
                                                    </div>
                                                    <span>{item.recurrence}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Footer Bar */}
                                        <div className="flex h-[39px] border-t border-white">
                                            {/* Status Badge - 78px width */}
                                            <div className={`w-[78px] flex-shrink-0 flex items-center justify-center text-xs font-semibold ${item.status === 'Activo' ? 'bg-[#B0E676] text-[#3D5B28]' : 'bg-[#FCA5A5] text-[#7F1D1D]'}`}>
                                                {item.status}
                                            </div>
                                            
                                            {/* White Separator */}
                                            <div className="w-[1px] bg-white"></div>
                                            
                                            {/* Reservas Section */}
                                            <div className="flex-1 bg-[#CFE5EF] flex items-center justify-start pl-4 md:justify-end md:pr-6 gap-2 text-[#333333] text-sm font-medium">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M9 11l3 3L22 4" />
                                                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                                                </svg>
                                                Reservas
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {/* New Schedule Card - Position 5 (FIXED) */}
                                <div className="bg-[#477C91] rounded-lg p-5 shadow-md flex flex-col items-center justify-center cursor-pointer hover:bg-[#3a667a] transition-colors w-[260px] h-[193px]">
                                    <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center mb-3">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                            <line x1="12" y1="5" x2="12" y2="19"></line>
                                            <line x1="5" y1="12" x2="19" y2="12"></line>
                                        </svg>
                                    </div>
                                    <span className="text-white font-bold text-lg">Nuevo horario</span>
                                </div>

                                {/* Remaining items (from position 5 onwards) */}
                                {schedulesData.slice(4).map((item) => (
                                    <div key={item.id} className="bg-white rounded-xl shadow-sm relative flex flex-col overflow-hidden hover:shadow-md transition-shadow w-[260px] h-[193px]">
                                        
                                        <div className="p-6 flex-1 relative">
                                            {/* Edit Icon */}
                                            <button className="absolute top-5 right-5 text-gray-400 hover:text-gray-600">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                                </svg>
                                            </button>

                                            <div className="space-y-4 mt-1">
                                                <div className="flex items-center gap-3 text-[15px] text-gray-700 font-normal">
                                                    <div className="w-5 h-5 flex items-center justify-center">
                                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5"/>
                                                            <path d="M12 7V12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                                        </svg>
                                                    </div>
                                                    <span>{item.time}</span>
                                                </div>
                                                <div className="flex items-center gap-3 text-[15px] text-gray-700 font-normal">
                                                    <div className="w-5 h-5 flex items-center justify-center">
                                                        <img src={IconUser} alt="" className="w-[18px] h-[18px] opacity-80" />
                                                    </div>
                                                    <span>{item.instructor}</span>
                                                </div>
                                                <div className="flex items-center gap-3 text-[15px] text-gray-700 font-normal">
                                                    <div className="w-5 h-5 flex items-center justify-center">
                                                         {/* Simple calendar/box icon */}
                                                         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                                                            <line x1="16" y1="2" x2="16" y2="6"/>
                                                            <line x1="8" y1="2" x2="8" y2="6"/>
                                                            <line x1="3" y1="10" x2="21" y2="10"/>
                                                         </svg>
                                                    </div>
                                                    <span>{item.recurrence}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Footer Bar */}
                                        <div className="flex h-[39px] border-t border-white">
                                            {/* Status Badge - 78px width */}
                                            <div className={`w-[78px] flex-shrink-0 flex items-center justify-center text-xs font-semibold ${item.status === 'Activo' ? 'bg-[#B0E676] text-[#3D5B28]' : 'bg-[#FCA5A5] text-[#7F1D1D]'}`}>
                                                {item.status}
                                            </div>
                                            
                                            {/* White Separator */}
                                            <div className="w-[1px] bg-white"></div>
                                            
                                            {/* Reservas Section */}
                                            <div className="flex-1 bg-[#CFE5EF] flex items-center justify-start pl-4 md:justify-end md:pr-6 gap-2 text-[#333333] text-sm font-medium">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M9 11l3 3L22 4" />
                                                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                                                </svg>
                                                Reservas
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="list"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="flex flex-col gap-6"
                            >
                                {/* New Schedule Button for List View */}
                                <button className="w-full bg-[#477C91] text-white py-3 rounded-lg flex items-center justify-center gap-2 font-bold shadow-sm hover:bg-[#3a667a] transition-colors">
                                    <div className="w-5 h-5 rounded-full border border-white flex items-center justify-center">
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                                            <line x1="12" y1="5" x2="12" y2="19"></line>
                                            <line x1="5" y1="12" x2="19" y2="12"></line>
                                        </svg>
                                    </div>
                                    Nuevo horario
                                </button>

                                <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
                                    <table className="w-full text-sm min-w-[800px]">
                                        {/* Table Header */}
                                        <thead className="bg-[#F9F4F0] border-b border-gray-100">
                                            <tr>
                                                <th className="py-4 px-6 text-left font-semibold text-gray-600 text-xs uppercase tracking-wider">Horario</th>
                                                <th className="py-4 px-6 text-left font-semibold text-gray-600 text-xs uppercase tracking-wider">Instructor</th>
                                                <th className="py-4 px-6 text-left font-semibold text-gray-600 text-xs uppercase tracking-wider">Recurrencia</th>
                                                <th className="py-4 px-6 text-center font-semibold text-gray-600 text-xs uppercase tracking-wider">Estatus</th>
                                                <th className="py-4 px-6 text-left font-semibold text-gray-600 text-xs uppercase tracking-wider">Reservas</th>
                                                <th className="py-4 px-6 text-center font-semibold text-gray-600 text-xs uppercase tracking-wider"></th>
                                            </tr>
                                        </thead>
                                        {/* Table Body */}
                                        <tbody className="divide-y divide-gray-100">
                                            {schedulesData.map((row, idx) => (
                                                <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                                                    <td className="py-4 px-6 text-gray-700">{row.time}</td>
                                                    <td className="py-4 px-6 text-gray-700">{row.instructor}</td>
                                                    <td className="py-4 px-6 text-gray-500">{row.recurrence}</td>
                                                    <td className="py-4 px-6 text-center">
                                                        <StatusBadge status={row.status} />
                                                    </td>
                                                    <td className="py-4 px-6">
                                                        <div className="flex items-center gap-2">
                                                            <div className={`w-4 h-4 rounded border flex items-center justify-center ${row.reservas ? 'bg-[#477C91] border-[#477C91]' : 'border-gray-300'}`}>
                                                                {row.reservas && <svg width="10" height="8" viewBox="0 0 12 10" fill="none"><path d="M1 5L4.5 8.5L11 1" stroke="white" strokeWidth="2"/></svg>}
                                                            </div>
                                                            <span className="text-gray-600">Reservas</span>
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-6 text-center">
                                                         <button className="text-gray-400 hover:text-gray-600 p-2">
                                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                                            </svg>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
             </div>
        </DashboardLayout>
    )
}

export default HorariosPage
