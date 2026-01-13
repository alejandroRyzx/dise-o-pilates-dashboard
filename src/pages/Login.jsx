import { Link, useNavigate } from 'react-router-dom';
import Typography from '../components/ui/Typography';
import Button from '../components/ui/Button';
import AppleIconSvg from '../assets/icons/appleicon.svg';
import { auth, googleProvider, signInWithPopup } from '../lib/firebase';

// SVG Icons
const GoogleIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M23.7663 12.2764C23.7663 11.4607 23.6999 10.6406 23.5588 9.83807H12.2401V14.4591H18.7217C18.4528 15.9494 17.5885 17.2678 16.323 18.1056V21.1039H20.1901C22.4608 19.0139 23.7663 15.9273 23.7663 12.2764Z" fill="black"/>
        <path d="M12.2401 24.0008C15.4764 24.0008 18.2059 22.9382 20.1945 21.1039L16.3274 18.1056C15.2517 18.8375 13.8627 19.252 12.2445 19.252C9.11388 19.252 6.45946 17.1399 5.50705 14.3003H1.5166V17.3912C3.55371 21.4434 7.7029 24.0008 12.2401 24.0008Z" fill="black"/>
        <path d="M5.5026 14.3003C5.00236 12.8099 5.00236 11.1961 5.5026 9.70575V6.61481H1.5166C-0.185516 10.0056 -0.185516 14.0004 1.5166 17.3912L5.5026 14.3003Z" fill="black"/>
        <path d="M12.2401 4.74966C13.9509 4.7232 15.6044 5.36697 16.8434 6.54867L20.2695 3.12262C18.0963 1.0855 15.2208 -0.0344664 12.2401 0.000808666C7.7029 0.000808666 3.55371 2.55822 1.5166 6.61481L5.5026 9.70575C6.45064 6.86173 9.10947 4.74966 12.2401 4.74966Z" fill="black"/>
    </svg>
);

const AppleIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.05 20.28C15.65 22.28 14.08 24 12.22 24C10.5 24 10.08 23 8.16 23C6.21 23 5.61 24 4.02 24C2.13 24 0.6 22.02 0.06 18.06C-0.53 13.91 2.37 10.88 5.25 10.77C6.98 10.71 8.21 11.83 9.3 11.83C10.33 11.83 11.89 10.56 13.63 10.72C14.35 10.75 16.39 11 17.65 12.78C17.56 12.84 15.68 13.9 15.77 16.87C15.84 19.34 18.02 20.19 18.06 20.21C18.03 20.31 17.76 21.2 17.05 20.28ZM12.03 7.25C12.85 6.22 13.34 4.86 13.19 3.5C12 3.55 10.5 4.3 9.68 5.26C8.94 6.13 8.36 7.55 8.56 8.91C9.88 9 11.23 8.25 12.03 7.25Z" />
    </svg>
);

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/');
  };

  const handleGoogleLogin = async () => {
      try {
          const result = await signInWithPopup(auth, googleProvider);
          const user = result.user;
          console.log("Logged in user:", user);
          // Store basic info if needed
          localStorage.setItem('userEmail', user.email);
          localStorage.setItem('userName', user.displayName);
          localStorage.setItem('userPhoto', user.photoURL);
          localStorage.setItem('userRole', 'client'); // Default role
          localStorage.setItem('isAuthenticated', 'true');
          
          navigate('/');
      } catch (error) {
          console.error("Error during Google login:", error);
          
          // Don't show alert if user just closed the popup
          if (error.code === 'auth/popup-closed-by-user') {
              return;
          }
          
          // Specific error messages
          let errorMessage = 'Error al iniciar sesión con Google';
          
          if (error.code === 'auth/unauthorized-domain') {
              errorMessage = `⚠️ Dominio no autorizado\n\nPara usar Google Login en localhost:\n\n1. Ve a Firebase Console\n2. Authentication → Sign-in method\n3. Agrega "localhost" a los dominios autorizados\n\nAlternativamente, usa "Continuar como invitado"`;
          } else if (error.code === 'auth/popup-blocked') {
              errorMessage = 'El navegador bloqueó la ventana emergente. Por favor, permite ventanas emergentes para este sitio.';
          } else if (error.code === 'auth/cancelled-popup-request') {
              errorMessage = 'Se canceló la solicitud de inicio de sesión.';
          } else {
              errorMessage = `Error de autenticación: ${error.code}\n${error.message}`;
          }
          
          alert(errorMessage);
      }
  };

  return (
    <div 
      className="min-h-screen w-full bg-white animate-fadeIn"
      style={{
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
        backgroundColor: '#FFFFFF'
      }}
    >
      <div className="flex flex-col min-h-screen bg-white max-w-[480px] mx-auto" style={{
        paddingTop: '1.5rem',
        paddingBottom: '1.5rem',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
        backgroundColor: '#FFFFFF'
      }}>


          {/* Header Strings */}
          <div className="flex flex-col items-center mb-8 text-center pt-8">
               <Typography variant="h1" className="text-[#2F4156] font-semibold text-[22px] mb-4">
                  Iniciar sesión o registrarse
               </Typography>
               <Typography variant="body2" className="text-gray-500 text-[14px] leading-relaxed max-w-[300px]">
                  ¿Ya tienes cuenta? Inicia sesión y descubre todas la experiencias fabulosas...
               </Typography>
          </div>

          {/* Input Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-6 w-full mb-6">
              <div className="flex flex-col gap-2">
                  <label className="text-[12px] font-bold text-[#2F4156] ml-1">
                      Dirección de correo electrónico <span className="text-red-500">*</span>
                  </label>
                  <input 
                      placeholder="Correo electrónico" 
                      type="email" 
                      className="w-full bg-white border border-gray-300 rounded-[25px] py-3.5 px-5 text-[#2F4156] placeholder-gray-400 focus:border-[#2F4156] outline-none transition-all"
                  />
              </div>
          </form>

          {/* Divider */}
          <div className="flex items-center justify-center gap-2 mb-6">
               <span className="h-[1px] w-4 bg-gray-300"></span>
               <span className="text-gray-400 text-[14px] font-medium">o</span>
               <span className="h-[1px] w-4 bg-gray-300"></span>
          </div>

          {/* Social Buttons */}
          <div className="flex flex-col gap-4 mb-8">
              <button 
                onClick={handleGoogleLogin}
                className="flex items-center justify-center gap-3 w-full border border-gray-300 rounded-[30px] py-3.5 hover:bg-gray-50 transition-colors"
              >
                  <GoogleIcon />
                  <span className="text-gray-700 text-[14px] font-medium">Continuar con Google</span>
              </button>
              <button className="flex items-center justify-center gap-3 w-full border border-gray-300 rounded-[30px] py-3.5 hover:bg-gray-50 transition-colors">
                  <img src={AppleIconSvg} alt="Apple" className="w-6 h-6" />
                  <span className="text-gray-700 text-[14px] font-medium">Continuar con Apple</span>
              </button>
          </div>

          {/* Terms */}
          <div className="mb-8 text-center px-4">
              <p className="text-gray-500 text-[11px] leading-relaxed">
                  Registrandote o ingresando, aceptas los <Link to="#" className="font-bold underline text-gray-600">Términos y Condiciones</Link> del servicio de Nomádica y las Políticas de Privacidad
              </p>
          </div>

          {/* Guest Button */}
          <button 
              onClick={() => navigate('/')}
              className="w-full bg-[#2F4156] text-white rounded-[30px] py-4 text-[16px] font-medium hover:bg-[#233242] transition-colors shadow-lg shadow-[#2F4156]/20 mb-4"
          >
              Continuar como invitado
          </button>

          {/* Instructor Login */}
          <button 
              className="w-full text-[#2F4156] py-2 text-[15px] font-bold hover:opacity-80 transition-opacity underline decoration-1 underline-offset-4"
              onClick={() => navigate('/login-instructor')}
          >
              Continuar como instructor
          </button>

      </div>
    </div>
  );
};

export default Login;
