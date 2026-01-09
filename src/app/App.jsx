import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from '../features/auth/pages/LoginPage'
import DashboardPage from '../features/dashboard/pages/DashboardPage'
import ReservasPage from '../features/dashboard/pages/ReservasPage'
import VentasPage from '../features/dashboard/pages/VentasPage'

import HorariosPage from '../features/dashboard/pages/HorariosPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/reservas" element={<ReservasPage />} />
        <Route path="/ventas" element={<VentasPage />} />
        <Route path="/horarios" element={<HorariosPage />} />
      </Routes>
    </Router>
  )
}

export default App
