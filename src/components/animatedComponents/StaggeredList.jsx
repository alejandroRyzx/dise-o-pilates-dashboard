import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

const StaggeredList = ({ children, className = '', stagger = 0.1, duration = 0.5, delay = 0 }) => {
  const listRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        listRef.current.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: duration,
          stagger: stagger,
          ease: 'power3.out',
          delay: delay
        }
      );
    }, listRef);

    return () => ctx.revert();
  }, [stagger, duration, delay]);

  return (
    <div ref={listRef} className={className}>
      {children}
    </div>
  );
};

export default StaggeredList;
