import React from 'react'
import { motion } from 'framer-motion'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import CalendarIcon from '../../../assets/icons/solar_calendar-outline.svg' 
import MaskGroupBg from '../../../assets/images/Mask group.png' 
import NumberTicker from '../../../components/magicui/number-ticker'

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

const DashboardPage = () => {
    const stats = [
        { value: 25, suffix: '', label: ['Reservas', 'recibidas'] },
        { value: 65, suffix: '%', label: ['Porcentaje de', 'ocupación'] },
        { value: 11, suffix: '', label: ['Paquetes', 'vendidos'] },
        { value: 7, suffix: '', label: ['Nuevos', 'usuarios'] },
        { value: 9, suffix: '', label: ['Horarios', 'disponibles'] },
    ]
// ... (rest of data)

// ... inside markup ...
                {/* Stats Circles - Centered */}
                <div className="flex items-center justify-around py-16 px-8">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-3">
                            <div className="w-[107px] h-[107px] rounded-full bg-gradient-to-br from-[#E9D8CD] to-[#FFFFFF] shadow-lg flex items-center justify-center border border-gray-50">
                                <span className="text-3xl font-bold text-gray-800 tracking-tight flex items-center justify-center">
                                    <NumberTicker value={stat.value} className="text-gray-800" />
                                    {stat.suffix}
                                </span>
                            </div>
                            <div className="text-center flex flex-col">
                                {stat.label.map((l, i) => (
                                    <span key={i} className="text-sm text-gray-600 font-medium leading-tight">{l}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

    const reservasData = [
        { horario: '7am a 8am', reservas: 5, cupos: 3 },
        { horario: '8am a 9am', reservas: 3, cupos: 5 },
        { horario: '9am a 10am', reservas: 4, cupos: 4 },
        { horario: '10am a 11am', reservas: 2, cupos: 6 },
        { horario: '11am a 12am', reservas: 1, cupos: 7 },
        { horario: '1pm a 2pm', reservas: 5, cupos: 3 },
    ]

    const ventasData = [
        { paquete: '8 horas', cantidad: 3, importe: '$400.00' },
        { paquete: '16 horas', cantidad: 5, importe: '$400.00' },
        { paquete: '25 horas', cantidad: 4, importe: '$400.00' },
        { paquete: '50 horas', cantidad: 2, importe: '$400.00' },
    ]

  return (
    <DashboardLayout>
        <div className="flex flex-col h-full">
            
            {/* Combined Header Stats Container */}
            <div className="w-full relative">
                {/* Background Image covering this whole section */}
                <div className="absolute inset-0 -z-10">
                     <img src={MaskGroupBg} alt="" className="w-full h-full object-cover" />
                </div>

                {/* Top Section with Padding */}
                <div className="px-8 pt-8 flex flex-col gap-8">
                    {/* Context Filters */}
                    <div className="flex items-center gap-4">
                        <div className="bg-white rounded-md shadow-sm w-[240px] h-[40px] flex items-center justify-between px-4 cursor-pointer">
                            <span className="text-sm text-gray-700 font-medium">Surf City</span>
                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 1L5 5L9 1" stroke="#6B7280" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </div>
                        
                        <div className="bg-white rounded-md shadow-sm w-[240px] h-[40px] flex items-center justify-between px-4 cursor-pointer">
                            <span className="text-[14px] text-gray-700 font-medium">Fecha</span>
                            <img src={CalendarIcon} alt="" className="w-[22px] h-[22px]" />
                        </div>
                    </div>

                    {/* Time Tabs */}
                    <div className="flex items-center gap-8 border-b border-black/5 pb-2 w-full max-w-2xl">
                        <button className="text-sm font-semibold text-gray-800 border-b-2 border-gray-800 pb-1 px-1">Hoy</button>
                        <button className="text-sm font-medium text-gray-500 hover:text-gray-700 px-1">Ayer</button>
                        <button className="text-sm font-medium text-gray-500 hover:text-gray-700 px-1">Esta semana</button>
                        <button className="text-sm font-medium text-gray-500 hover:text-gray-700 px-1">Este mes</button>
                    </div>
                </div>

                {/* Stats Circles - Centered */}
                <div className="flex items-center justify-around py-16 px-8">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-3">
                            <div className="w-[107px] h-[107px] rounded-full bg-gradient-to-br from-[#E9D8CD] to-[#FFFFFF] shadow-lg flex items-center justify-center border border-gray-50">
                                <span className="text-3xl font-bold text-black tracking-tight flex items-center justify-center">
                                    <NumberTicker value={stat.value} className="text-black" />
                                    {stat.suffix}
                                </span>
                            </div>
                            <div className="text-center flex flex-col">
                                {stat.label.map((l, i) => (
                                    <span key={i} className="text-sm text-gray-600 font-medium leading-tight">{l}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Content Grid with Padding */}
            <div className="px-8 pb-8 flex-1 min-h-0 mt-4">
                <div className="grid grid-cols-12 gap-8 h-full">
                    
                    {/* Left Table: Reservas */}
                    <div className="col-span-7 bg-white rounded-lg shadow-sm p-6 flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-[18px] font-semibold text-gray-800 ml-2">RESERVAS</h3>
                            <div className="border border-gray-200 rounded-md w-[240px] h-[40px] flex items-center justify-between px-4 cursor-pointer">
                                <span className="text-[14px] text-gray-600">Fecha</span>
                                <img src={CalendarIcon} alt="" className="w-[22px] h-[22px]" />
                            </div>
                        </div>

                        <div className="flex-1 overflow-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="border-b border-gray-200 text-left">
                                        <th className="font-medium text-gray-500 py-3 pl-2">Horario</th>
                                        <th className="font-medium text-gray-500 py-3 text-center">Reservas</th>
                                        <th className="font-medium text-gray-500 py-3 text-right pr-2">Cupos disponibles</th>
                                    </tr>
                                </thead>
                                <motion.tbody 
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="visible"
                                >
                                    {reservasData.map((row, idx) => (
                                        <motion.tr 
                                            key={idx} 
                                            variants={itemVariants}
                                            className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                                        >
                                            <td className="py-3 pl-2 text-gray-700">{row.horario}</td>
                                            <td className="py-3 text-center text-gray-700">{row.reservas}</td>
                                            <td className="py-3 text-right pr-2 text-gray-700">{row.cupos}</td>
                                        </motion.tr>
                                    ))}
                                </motion.tbody>
                            </table>
                        </div>
                    </div>

                    {/* Right Card: Reporte de Ventas */}
                    <div className="col-span-5 bg-white rounded-lg shadow-sm p-6 flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-[18px] font-semibold text-gray-800">REPORTE DE VENTAS</h3>
                            <button className="bg-[#F4E9AB] hover:bg-[#eadd87] text-gray-800 text-[14px] font-medium w-[170px] h-[35px] rounded-full transition-colors flex items-center justify-center">
                                Historial de ventas
                            </button>
                        </div>

                        <div className="flex-1 overflow-auto">
                             <table className="w-full text-sm">
                                <thead className="bg-[#C8E1EB]">
                                    <tr className="text-left">
                                        <th className="font-medium text-gray-600 py-2 pl-3">Paquete</th>
                                        <th className="font-medium text-gray-600 py-2 text-center">Paquetes vendidos</th>
                                        <th className="font-medium text-gray-600 py-2 text-right pr-3">Importe</th>
                                    </tr>
                                </thead>
                                <motion.tbody
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="visible"
                                >
                                    {ventasData.map((row, idx) => (
                                        <motion.tr 
                                            key={idx} 
                                            variants={itemVariants}
                                            className="border-b border-gray-50 last:border-0"
                                        >
                                            <td className="py-3 pl-3 text-gray-700">{row.paquete}</td>
                                            <td className="py-3 text-center text-gray-700">{row.cantidad}</td>
                                            <td className="py-3 text-right pr-3 text-gray-700">{row.importe}</td>
                                        </motion.tr>
                                    ))}
                                    {/* Total Row - animate separately or as last item */}
                                    <motion.tr variants={itemVariants}>
                                        <td colSpan="2" className="py-4 text-right pr-4 font-bold text-gray-800 text-center">
                                            14
                                        </td>
                                        <td className="py-2 px-1"> 
                                            {/* Green total box */}
                                            <div className="bg-[#A5E565] text-gray-800 font-bold py-2 text-center rounded">
                                                $1,450.00
                                            </div>
                                        </td>
                                    </motion.tr>
                                </motion.tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </DashboardLayout>
  )
}

export default DashboardPage
