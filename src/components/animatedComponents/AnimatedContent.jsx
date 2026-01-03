import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const AnimatedContent = ({
  children,
  distance = 100,
  direction = 'vertical',
  reverse = false,
  config = { duration: 1, ease: 'power3.out' },
  initialOpacity = 0,
  animateOpacity = true,
  scale = 1,
  threshold = 0.1,
  delay = 0,
  className = '',
  ...props
}) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Determine start position based on direction and reverse
            let xValue = 0;
            let yValue = 0;

            if (direction === 'horizontal') {
              xValue = reverse ? distance : -distance;
            } else {
              yValue = reverse ? -distance : distance;
            }

            gsap.fromTo(
              el,
              {
                x: xValue,
                y: yValue,
                opacity: animateOpacity ? initialOpacity : 1,
                scale: scale,
              },
              {
                x: 0,
                y: 0,
                opacity: 1,
                scale: 1,
                duration: config.duration,
                ease: config.ease,
                delay: delay,
              }
            );
            observer.unobserve(el);
          }
        });
      },
      { threshold }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [distance, direction, reverse, config, initialOpacity, animateOpacity, scale, threshold, delay]);

  return <div ref={ref} className={className} style={{ opacity: initialOpacity }} {...props}>{children}</div>;
};

export default AnimatedContent;
