import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Login from './pages/Login';
import LoginInstructor from './pages/LoginInstructor';
import Home from './pages/Home';
import HomeInstructor from './pages/HomeInstructor';
import ScannerInstructor from './pages/ScannerInstructor';
import Reservas from './pages/Reservas';
import Paquetes from './pages/Paquetes';
import MiCuenta from './pages/MiCuenta';
import Notificaciones from './pages/Notificaciones';
import DetalleNotificacion from './pages/DetalleNotificacion';
import DetalleReserva from './pages/DetalleReserva';
import ReservaConfirmada from './pages/ReservaConfirmada';
import Checkout from './pages/Checkout';
import PasarelaPago from './pages/PasarelaPago';
import AppLayout from './components/layout/AppLayout';

// Component to handle theme color changes
function ThemeColorManager() {
  const location = useLocation();

  useEffect(() => {
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    const body = document.body;
    const root = document.getElementById('root');
    
    // Determine color based on route
    let color = '#477C91'; // Default BottomNav color
    
    if (location.pathname === '/reserva-confirmada') {
      color = '#A8E6CF'; // Green for confirmation page
    }
    
    // Update meta theme color
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', color);
    }
    
    // Update body and root background
    if (body) {
      body.style.backgroundColor = color;
    }
    if (root) {
      root.style.backgroundColor = color;
    }
  }, [location.pathname]);

  return null;
}

function App() {
  const userRole = localStorage.getItem('userRole');

  return (
    <BrowserRouter>
      <ThemeColorManager />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/login-instructor" element={<LoginInstructor />} />
        
        {/* Protected Routes inside Layout */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomeSwitcher />} />
          <Route path="/reservas" element={<Reservas />} />
          <Route path="/reserva/:id" element={<DetalleReserva />} />
          <Route path="/reserva-confirmada" element={<ReservaConfirmada />} />
          <Route path="/paquetes" element={<Paquetes />} />
          <Route path="/mi-cuenta" element={<MiCuenta />} />
          <Route path="/notificaciones" element={<Notificaciones />} />
          <Route path="/notificaciones/:id" element={<DetalleNotificacion />} />
          <Route path="/scanner-instructor" element={<ScannerInstructor />} />
        </Route>
        
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/pasarela-pago" element={<PasarelaPago />} />
        
        {/* Redirect unknown routes to Home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

// Helper component to switch Home based on role
function HomeSwitcher() {
  const userRole = localStorage.getItem('userRole');
  return userRole === 'instructor' ? <HomeInstructor /> : <Home />;
}

export default App;
