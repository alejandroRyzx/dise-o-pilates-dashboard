import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Typography from '../components/ui/Typography';
import StaggeredList from '../components/animatedComponents/StaggeredList';
import PayCheckIcon from '../assets/icons/pay_check.svg';

const PackageCard = ({ count, label, title, validity, price, onBuy }) => {
  return (
    <div className="bg-white rounded-[20px] p-4 flex flex-row items-center gap-4 shadow-sm w-full mb-3 min-h-[100px]">
      {/* Count Section */}
      <div className="flex flex-col items-center justify-center w-[75px] h-[75px] bg-[#F8F9FA] rounded-[15px] shrink-0">
        <span className="text-[#2F4156] text-[32px] font-bold leading-none -mt-1">{count}</span>
        <span className="text-[#2F4156] text-[14px] font-semibold">{label}</span>
      </div>

      {/* Info Section */}
      <div className="flex flex-col flex-1 justify-center gap-0.5 min-w-0">
        <span className="text-[#2F4156] text-[14px] font-semibold uppercase leading-tight truncate">{title}</span>
        <span className="text-[#9CA3AF] text-[14px] font-normal truncate">{validity}</span>
        <span className="text-[#597C8E] text-[18px] font-bold mt-1">{price}</span>
      </div>

      {/* Buy Button */}
      <button 
        onClick={onBuy}
        className="flex flex-col items-center justify-center w-[75px] h-[75px] border border-[#B0BEC5] rounded-[15px] shrink-0 hover:bg-gray-50 transition-colors active:scale-95 bg-white shadow-sm"
      >
        <img src={PayCheckIcon} alt="Comprar" className="w-[30px] h-[30px] object-contain mb-1" />
        <span className="text-[#597C8E] text-[11px] font-bold leading-none">Comprar</span>
      </button>
    </div>
  );
};

const Paquetes = () => {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const packages = [
    { id: 1, count: 1, label: 'Clase', title: 'CLASE INDIVIDUAL', validity: 'Vigencia: 30 días', price: '$15.00' },
    { id: 2, count: 8, label: 'Clases', title: 'PAQUETE 8 CLASES', validity: 'Vigencia: 30 días', price: '$55.00' },
    { id: 3, count: 25, label: 'Clases', title: 'PAQUETE 25 CLASES', validity: 'Vigencia: 60 días', price: '$150.00' },
    { id: 4, count: 50, label: 'Clases', title: 'PAQUETE 50 CLASES', validity: 'Vigencia: 180 días', price: '$285.00' },
  ];

  const handleBuy = (pkg) => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    if (!isAuthenticated) {
        navigate('/login');
    } else {
        navigate('/checkout', { state: { packageData: pkg } });
    }
  };

  return (
    <div className={`flex flex-col h-full bg-[#CBE4EE] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Header */}
      <div className="px-6 pt-2 pb-6 md:pt-10 md:pb-10">
        <Typography variant="h1" className="text-[#2F4156] text-[24px] font-bold">
          Paquetes y membresías
        </Typography>
      </div>

      {/* Content Sheet */}
      <div className="flex-1 bg-[#F5F2EF] rounded-t-[35px] px-5 pt-8 overflow-y-auto">
        <StaggeredList className="flex flex-col gap-3 pb-24" delay={0.1}>
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} {...pkg} onBuy={() => handleBuy(pkg)} />
          ))}
        </StaggeredList>
      </div>
    </div>
  );
};

export default Paquetes;
