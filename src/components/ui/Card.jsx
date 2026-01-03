const Card = ({ children, className = '' }) => {
  return (
    <div className={`bg-white rounded-3xl p-6 shadow-sm mb-4 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
