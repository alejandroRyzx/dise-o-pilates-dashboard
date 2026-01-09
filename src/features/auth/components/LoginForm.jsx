import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import UserIcon from '../../../assets/icons/user.svg'
import LockIcon from '../../../assets/icons/candado.svg'
import { RippleButton } from '../../../components/magicui/ripple-button'

const LoginForm = () => {
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <div className="w-full flex flex-col gap-5">
        {/* Username Input */}
        <div className="relative flex items-center border-b border-white/50 py-3 transition-colors focus-within:border-white">
            <img src={UserIcon} alt="" className="w-4 h-4 mr-3 opacity-90" />
            <input 
                type="text" 
                placeholder="Usuario" 
                className="w-full bg-transparent text-white text-sm placeholder-gray-300 focus:outline-none font-light"
            />
        </div>

        {/* Password Input */}
        <div className="relative flex items-center border-b border-white/50 py-3 transition-colors focus-within:border-white">
             <img src={LockIcon} alt="" className="w-4 h-4 mr-3 opacity-90" />
            <input 
                type="password" 
                placeholder="Contraseña" 
                className="w-full bg-transparent text-white text-sm placeholder-gray-300 focus:outline-none font-light"
            />
        </div>

        {/* Forgot Password */}
        <div className="flex justify-end">
            <a href="#" className="text-xs text-white/80 hover:text-white underline decoration-transparent hover:decoration-white transition-all">
                Olvidaste contraseña
            </a>
        </div>



        {/* Submit Button */}
        <RippleButton 
            className="w-full py-3 bg-[#A5E565] hover:bg-[#bbf075] text-[#1e3a47] font-medium text-[14px] rounded-full transition-colors mt-4 border-none"
            style={{ fontFamily: 'Roboto, sans-serif' }}
            rippleColor="rgba(255, 255, 255, 0.5)"
            onClick={handleLogin}
        >
            INGRESAR
        </RippleButton>
    </div>
  )
}

export default LoginForm
