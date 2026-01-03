import { useState, useEffect } from 'react';
import Typography from '../components/ui/Typography';
import StaggeredList from '../components/animatedComponents/StaggeredList';
import PayCheckIcon from '../assets/icons/pay_check.svg';

const PackageCard = ({ count, label, title, validity, price, onBuy }) => {
  return (
    <div className="bg-white rounded-[20px] p-3 flex flex-col items-center justify-between shadow-sm h-full min-h-[160px]">
      {/* Count Section */}
      <div className="flex flex-col items-center justify-center w-full bg-[#F8F8F8] rounded-[15px] py-2 mb-2">
        <span className="text-[#2F4156] text-[28px] font-bold leading-none">{count}</span>
        <span className="text-[#2F4156] text-[10px] font-medium">{label}</span>
      </div>

      {/* Info Section */}
      <div className="flex flex-col items-center gap-0.5 w-full text-center">
        <span className="text-[#2F4156] text-[10px] font-bold uppercase leading-tight truncate w-full">{title}</span>
        <span className="text-[#9CA3AF] text-[9px] font-normal truncate w-full">{validity}</span>
        <span className="text-[#597C8E] text-[16px] font-bold mt-1">{price}</span>
      </div>

      {/* Buy Button */}
      <button 
        onClick={onBuy}
        className="flex items-center justify-center w-full border border-[#597C8E] rounded-[12px] py-1.5 mt-2 hover:bg-gray-50 transition-colors active:scale-95 bg-white shadow-sm gap-2"
      >
        <img src={PayCheckIcon} alt="Comprar" className="w-4 h-4 object-contain" />
        <span className="text-[#597C8E] text-[10px] font-bold">Comprar</span>
      </button>
    </div>
  );
};

const Paquetes = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const packages = [
    { id: 1, count: 1, label: 'Clase', title: 'CLASE INDIVIDUAL', validity: 'Vigencia: 30 días', price: '$15.00' },
    { id: 2, count: 5, label: 'Clases', title: 'PAQUETE 5', validity: 'Vigencia: 45 días', price: '$65.00' },
    { id: 3, count: 10, label: 'Clases', title: 'PAQUETE 10', validity: 'Vigencia: 60 días', price: '$120.00' },
    { id: 4, count: 20, label: 'Clases', title: 'PAQUETE 20', validity: 'Vigencia: 90 días', price: '$220.00' },
  ];

  return (
    <div className={`flex flex-col h-full bg-[#CBE4EE] transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Header */}
      <div className="px-6 pt-2 pb-6 md:pt-10 md:pb-10">
        <Typography variant="h1" className="text-[#2F4156] text-[24px] font-bold">
          Paquetes y membresías
        </Typography>
      </div>

      {/* Content Sheet */}
      <div className="flex-1 bg-[#F5F2EF] rounded-t-[35px] px-4 pt-6 md:pt-16 overflow-y-auto">
        <StaggeredList className="grid grid-cols-2 gap-3 pb-24" delay={0.1}>
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} {...pkg} />
          ))}
        </StaggeredList>
      </div>
    </div>
  );
};

export default Paquetes;
