const IconButton = ({ children, className = '', ...props }) => {
  return (
    <button 
      className={`p-2 rounded-full hover:bg-black/5 transition-colors ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default IconButton;
