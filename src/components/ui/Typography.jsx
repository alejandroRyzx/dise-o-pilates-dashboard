const Typography = ({ variant = 'body1', component, className = '', children, style = {}, ...props }) => {
  // Responsive font sizes using clamp(min, preferred, max)
  const responsiveStyles = {
    h1: {
      fontSize: 'clamp(1.5rem, 5vw, 2rem)',      // 24px - 32px
      fontWeight: '700',
      lineHeight: '1.2'
    },
    h2: {
      fontSize: 'clamp(1.25rem, 4vw, 1.75rem)',  // 20px - 28px
      fontWeight: '700',
      lineHeight: '1.3'
    },
    h3: {
      fontSize: 'clamp(1.125rem, 3.5vw, 1.5rem)', // 18px - 24px
      fontWeight: '600',
      lineHeight: '1.4'
    },
    h4: {
      fontSize: 'clamp(1rem, 3vw, 1.25rem)',      // 16px - 20px
      fontWeight: '600',
      lineHeight: '1.4'
    },
    body1: {
      fontSize: 'clamp(0.875rem, 2.5vw, 1rem)',  // 14px - 16px
      fontWeight: '400',
      lineHeight: '1.5'
    },
    body2: {
      fontSize: 'clamp(0.75rem, 2vw, 0.875rem)', // 12px - 14px
      fontWeight: '400',
      lineHeight: '1.5'
    },
    caption: {
      fontSize: 'clamp(0.625rem, 1.8vw, 0.75rem)', // 10px - 12px
      fontWeight: '400',
      lineHeight: '1.4',
      color: '#6B7280'
    },
    button: {
      fontSize: 'clamp(0.875rem, 2.5vw, 1rem)',  // 14px - 16px
      fontWeight: '500',
      lineHeight: '1.5'
    }
  };

  const Component = component || (variant.startsWith('h') ? variant : 'p');
  const variantStyle = responsiveStyles[variant] || responsiveStyles.body1;

  return (
    <Component 
      className={className} 
      style={{ ...variantStyle, ...style }}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Typography;
