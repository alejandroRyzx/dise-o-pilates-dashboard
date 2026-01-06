import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Typography from '../components/ui/Typography';
import Button from '../components/ui/Button';
import LogoPilates from '../assets/Logo/Logo_pilates.svg';

const LoginInstructor = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Simple local authentication check
    if (username === 'Admin' && password === 'admin') {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userRole', 'instructor');
      localStorage.setItem('userName', 'Alex');
      navigate('/');
    } else {
      alert('Usuario o contraseña incorrectos. Prueba con Admin / admin');
    }
  };

  return (
    <div 
      className="min-h-screen w-full bg-white"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
        backgroundColor: '#FFFFFF'
      }}
    >
      <div className="flex flex-col min-h-screen bg-white max-w-[480px] mx-auto" style={{
        paddingTop: '4rem',
        paddingBottom: '1.5rem',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
        backgroundColor: '#FFFFFF'
      }}>
        
        {/* Back Button */}
        <button 
          onClick={() => navigate('/login')}
          className="self-start mb-4 p-2"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2F4156" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        {/* Logo Section */}
        <div className="flex justify-center mb-4">
          <img 
              src={LogoPilates} 
              alt="Wave Pilates Logo" 
              style={{ width: '200px', height: '140px' }}
              className="object-contain block"
          />
        </div>

        {/* Header Strings */}
        <div className="flex flex-col items-center mb-10 text-center pt-6">
             <Typography variant="body2" className="text-gray-500 text-[14px] leading-relaxed max-w-[300px]">
                Ingresa tus credenciales para acceder al panel de instructor.
             </Typography>
        </div>

        {/* Input Form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-6 w-full mb-6">
            <div className="flex flex-col gap-2">
                <label className="text-[12px] font-bold text-[#2F4156] ml-1">
                    Nombre de usuario <span className="text-red-500">*</span>
                </label>
                <input 
                    placeholder="Usuario" 
                    type="text" 
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-[25px] py-3.5 px-5 text-[#2F4156] placeholder-gray-400 focus:border-[#2F4156] outline-none transition-all"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-[12px] font-bold text-[#2F4156] ml-1">
                    Contraseña <span className="text-red-500">*</span>
                </label>
                <input 
                    placeholder="Contraseña" 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-[25px] py-3.5 px-5 text-[#2F4156] placeholder-gray-400 focus:border-[#2F4156] outline-none transition-all"
                />
            </div>

            <Button 
                type="submit"
                className="w-full py-4 text-[16px] font-medium"
            >
                Entrar
            </Button>
        </form>

        <div className="mt-auto text-center pb-8">
            <p className="text-gray-500 text-[12px]">
                ¿Problemas para entrar? Contacta a soporte.
            </p>
        </div>

      </div>
    </div>
  );
};

export default LoginInstructor;
