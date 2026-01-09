import LoginForm from '../components/LoginForm'
import BgLogin from '../../../assets/images/bgloginwave.png'
import WaveLogo from '../../../assets/logos/wave.svg'
import WaveLogoBW from '../../../assets/logos/wavesvg.svg'

const LoginPage = () => {
  return (
    <div className="min-h-screen w-full flex relative overflow-hidden bg-white">
        {/* Background Image - Extends beyond left side */}
        <div className="absolute top-0 left-0 h-full w-[75%] lg:w-[70%] xl:w-[68%] bg-black">
            <img 
                src={BgLogin} 
                alt="Pilates Background" 
                className="w-full h-full object-cover object-center opacity-70"
            />
            
            {/* Bottom Left Logo */}
            <div className="absolute bottom-8 left-8 z-20">
                <img src={WaveLogoBW} alt="Wave Pilates" className="w-[280px] xl:w-[341px] h-auto opacity-80" />
            </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full flex items-center justify-end p-4 sm:p-8 lg:p-12 xl:p-16 relative z-10">
            {/* Blue Card */}
            <div className="w-full max-w-[534px] bg-[#477C91] rounded-lg shadow-2xl flex flex-col items-center justify-center p-8 sm:p-10 lg:p-12 min-h-[600px] lg:min-h-[632px]">
                
                {/* Logo */}
                <div className="mb-6"> 
                    <img src={WaveLogo} alt="Wave Pilates & Barre" className="w-40 sm:w-48" />
                </div>

               <h1 className="text-white text-[24px] sm:text-[28px] lg:text-[30px] font-semibold mb-8 lg:mb-12 text-center tracking-wide" style={{ fontFamily: 'Roboto, sans-serif' }}>Panel Administrativo</h1>
               
               <div className="w-full px-2 sm:px-4">
                   <LoginForm />
               </div>
            </div>
        </div>
    </div>
  )
}

export default LoginPage
