const Card = ({ children, className = '', style = {}, ...props }) => {
  const responsiveStyle = {
    padding: 'clamp(12px, 3vw, 16px)',
    borderRadius: 'clamp(15px, 4vw, 20px)',
    ...style
  };

  return (
    <div 
      className={`bg-white shadow-sm ${className}`}
      style={responsiveStyle}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
