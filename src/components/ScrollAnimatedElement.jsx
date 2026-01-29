import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export const ScrollAnimatedElement = ({
  children,
  className = '',
  animation = 'scroll-fade-in',
  delay = 0,
  threshold = 0.1,
  triggerOnce = true,
}) => {
  const [ref, isVisible] = useScrollAnimation({ threshold, triggerOnce });

  return (
    <div
      ref={ref}
      className={`${className} ${animation} ${isVisible ? 'visible' : ''}`}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
      }}
    >
      {children}
    </div>
  );
};

export default ScrollAnimatedElement;
