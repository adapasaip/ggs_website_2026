import React, { useEffect, useRef } from 'react';

export const FloatingElement = ({ children, delay = 0, distance = 20 }) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    element.style.animation = `float ${3 + delay * 0.5}s ease-in-out infinite`;
    element.style.animationDelay = `${delay * 0.1}s`;
  }, [delay]);

  return (
    <>
      <div ref={elementRef} className="relative">
        {children}
      </div>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-${distance}px) rotate(2deg); }
        }
      `}</style>
    </>
  );
};
