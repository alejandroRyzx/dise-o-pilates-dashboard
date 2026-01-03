const Input = ({ label, className = '', ...props }) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label className="text-sm font-medium text-pilates-dark ml-1">{label}</label>}
      <input 
        className="w-full bg-pilates-background border-none rounded-2xl py-4 px-5 text-pilates-dark placeholder-gray-400 focus:ring-2 focus:ring-pilates-primary outline-none transition-all"
        {...props}
      />
    </div>
  );
};

export default Input;
