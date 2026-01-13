const Button = ({ children, className = '', variant = 'primary', disabled = false, ...props }) => {
  const baseStyles = "py-3 px-6 rounded-full font-medium transition-all duration-200";
  const activeStyles = disabled ? "" : "active:scale-95";
  const variants = {
    primary: "bg-[#2F4156] text-white hover:brightness-110 transition-all duration-200",
    secondary: "bg-[#E3E3E3] text-[#AEAEAE] hover:brightness-90 transition-all duration-200",
    outline: "border-2 border-[#2F4156] text-[#2F4156] hover:bg-[#2F4156]/10"
  };

  return (
    <button 
      className={`${baseStyles} ${activeStyles} ${!disabled ? variants[variant] : ''} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
