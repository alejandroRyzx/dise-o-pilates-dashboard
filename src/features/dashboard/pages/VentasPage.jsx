import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import IconSemana from '../../../assets/icons/calendarionaranjasvg.svg'
import IconPaquetesComprados from '../../../assets/icons/aprobado.svg' 
import IconMonto from '../../../assets/icons/date.svg' 
import IconUsuario from '../../../assets/icons/usuarios.svg' 
import IconTicket from '../../../assets/icons/ticket.svg' 
import IconCalendarFilter from '../../../assets/icons/fe_calendar.svg'

// Mock data for Ventas
const ventasData = [
    { id: 1, date: '12/02/2026', package: '8 Clases', user: 'Josseline Orantes', value: '$50.00' },
    { id: 2, date: '12/02/2026', package: '16 Clases', user: 'Cristina Hernández', value: '$100.00' },
    { id: 3, date: '11/02/2026', package: '16 Clases', user: 'Lissette Peña', value: '$100.00' },
    { id: 4, date: '11/02/2026', package: '8 Clases', user: 'Carolina Vidal', value: '$50.00' },
    { id: 5, date: '11/02/2026', package: '8 Clases', user: 'Beatriz Vazquez', value: '$50.00' },
    { id: 6, date: '10/02/2026', package: '25 Clases', user: 'Jessica Pineda', value: '$200.00' },
    { id: 7, date: '10/02/2026', package: '16 Clases', user: 'Marta Figueroa', value: '$100.00' },
    { id: 8, date: '9/02/2026', package: '25 Clases', user: 'María Luisa Hernríquez', value: '$200.00' },
    { id: 9, date: '9/02/2026', package: '8 Clases', user: 'Raquel Orellana', value: '$50.00' },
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

const FilterDropdown = ({ label, icon }) => (
    <div className="bg-white rounded-md h-[40px] w-[240px] px-4 flex items-center justify-between shadow-sm cursor-pointer border border-gray-100/50">
        <span className="text-[14px] text-gray-700 font-medium">{label}</span>
        {icon ? (
            <img src={icon} alt="" className="w-4 h-4 text-gray-400 opacity-60" />
        ) : (
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L5 5L9 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        )}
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

const SaleDetailPanel = ({ sale, onClose }) => {
    return (
        <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-white shadow-2xl z-50 flex flex-col border-l border-gray-100 font-roboto"
        >
            {/* Header */}
            <div className="pt-8 px-6 pb-4 flex items-center justify-between relative">
                <button onClick={onClose} className="absolute left-6 top-8 text-gray-400 hover:text-gray-600">
                    <div className="w-8 h-8 rounded-full bg-[#477C91] flex items-center justify-center">
                         <svg width="12" height="12" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1L5 13M1 1L13 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                </button>
                <div className="w-full text-center">
                    <h2 className="text-lg font-medium text-gray-600">Detalle de venta</h2>
                </div>
            </div>

            <div className="px-8 mt-8 flex-1 overflow-auto">
                <div className="space-y-8">
                    {/* Package Data */}
                    <div>
                        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">DATOS DEL PAQUETE</h3>
                        <div className="space-y-2">
                            <div className="bg-[#F9F4F0] p-4 text-gray-700 font-medium text-sm rounded-sm">
                                Paquete: {sale.package}
                            </div>
                            <div className="bg-white p-4 text-gray-500 text-sm rounded-sm">
                                Comprado el: Viernes, 17 de febrero 2025
                            </div>
                        </div>
                    </div>

                    {/* Client Data */}
                    <div>
                        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">DATOS DEL CLIENTE</h3>
                        <div className="space-y-2">
                             <div className="bg-[#F9F4F0] p-4 text-gray-700 font-medium text-sm rounded-sm">
                                Nombre: {sale.user}
                            </div>
                            <div className="bg-white p-4 text-gray-500 text-sm rounded-sm">
                                Correo: example@correo.com
                            </div>
                            <div className="bg-[#F9F4F0] p-4 text-gray-700 font-medium text-sm rounded-sm">
                                Método de pago: Tarjeta
                            </div>
                             <div className="bg-white p-4 text-gray-500 text-sm rounded-sm">
                                Número: **** **** **** 0987
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

const VentasPage = () => {
  const [selectedSale, setSelectedSale] = useState(null)

  return (
    <DashboardLayout>
        <div className="flex flex-col h-full relative">
            
            {/* Main Content Area */}
            <div className="flex-1 px-4 md:px-8 pt-8 pb-20 overflow-auto bg-[#F9F4F0]">
                
                {/* Title */}
                <h1 className="text-2xl font-bold text-gray-800 mb-8">Ventas realizadas</h1>

                {/* Filters Row - Aligned to Right */}
                <div className="flex flex-wrap items-center justify-end gap-4 mb-8">
                    <FilterDropdown label="Surf City" />
                    <FilterDropdown label="Fecha" icon={IconCalendarFilter} />
                    <FilterDropdown label="Tipo de paquete" />
                </div>

                {/* Table Container */}
                <div className="bg-white rounded-lg shadow-sm overflow-x-auto">
                    <table className="w-full text-sm min-w-[800px]">
                        <thead className="bg-white border-b border-gray-100">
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
                                        Paquete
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
                                        Valor
                                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1 1L5 5L9 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                </th>
                                <th className="py-4 font-medium text-gray-500 uppercase text-xs tracking-wider cursor-pointer group text-center">
                                    <div className="flex items-center justify-center gap-1">
                                        Detalle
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
                            {ventasData.map((row, idx) => (
                                <motion.tr 
                                    key={row.id} 
                                    variants={itemVariants}
                                    className={`${idx % 2 === 0 ? 'bg-gray-100' : 'bg-white'} hover:bg-gray-50 transition-colors`}
                                >
                                    <td className="py-4 text-gray-600 text-center">{row.date}</td>
                                    <td className="py-4 text-gray-600 text-center">{row.package}</td>
                                    <td className="py-4 text-gray-700 font-medium">
                                        <div className="w-[190px] mx-auto flex items-center justify-start gap-3">
                                            <div className="w-[22px] h-[22px] flex-shrink-0 flex items-center justify-center">
                                                <img src={IconUsuario} alt="" className="w-full h-full object-contain" />
                                            </div>
                                            <span className="truncate">{row.user}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 text-gray-600 text-center">{row.value}</td>
                                    <td className="py-4 text-center">
                                        <div 
                                            onClick={() => setSelectedSale(row)}
                                            className="w-[22px] h-[22px] mx-auto flex items-center justify-center cursor-pointer opacity-80 hover:opacity-100"
                                        >
                                            <img src={IconTicket} alt="Detalle" className="w-full h-full object-contain" />
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                        </motion.tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Dark Footer Bar */}
            <div className="absolute bottom-0 w-full h-[65px] bg-[#373737] flex items-center justify-between z-10 overflow-hidden">
                <div className="flex-1 flex justify-end items-center h-full overflow-x-auto px-4 md:px-0 scrollbar-hide"> 
                    <div className="flex gap-8 md:gap-16 pr-4 md:pr-16 min-w-[300px] justify-end">
                        <FooterStat icon={IconSemana} label="Semana" value="28FEB - 7MAR" />
                        <FooterStat icon={IconPaquetesComprados} label="Paquetes comprados" value="12" />
                    </div>
                </div>
                <div className="w-[200px] md:w-[325px] h-full bg-[#222222] flex items-center justify-center flex-shrink-0">
                    <FooterStat icon={IconMonto} label="Monto recibido" value="$1,150.00" />
                </div>
            </div>

             {/* Slide-out Sale Detail Panel */}
            <AnimatePresence>
                {selectedSale && (
                    <>
                         {/* Backdrop */}
                         <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.2 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedSale(null)}
                            className="fixed inset-0 bg-black z-40"
                        />
                        <SaleDetailPanel sale={selectedSale} onClose={() => setSelectedSale(null)} />
                    </>
                )}
            </AnimatePresence>

        </div>
    </DashboardLayout>
  )
}

export default VentasPage
