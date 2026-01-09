import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

const DashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen w-full bg-[#EFEBE9] overflow-hidden font-roboto">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <main className="flex-1 overflow-auto relative">
          {/* Background curved shape placeholder - mimicking the Figma background */}
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
             {/* We will add the background SVG later if needed, or CSS gradients */}
             <div className="w-[120%] h-[500px] bg-[#E5E0DE] absolute -top-24 -left-10 rounded-[100%] blur-3xl opacity-50 transform rotate-[-5deg]"></div>
          </div>
          
          <div className="relative z-10 h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default DashboardLayout
