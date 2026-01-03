const Typography = ({ variant = 'body1', component, className = '', children, ...props }) => {
  const styles = {
    h1: "text-3xl font-bold",
    h2: "text-2xl font-bold",
    h3: "text-xl font-semibold",
    body1: "text-base",
    body2: "text-sm",
    caption: "text-xs text-gray-500"
  };

  const Component = component || (variant.startsWith('h') ? variant : 'p');

  return (
    <Component className={`${styles[variant]} ${className}`} {...props}>
      {children}
    </Component>
  );
};

export default Typography;
