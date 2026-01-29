import React from 'react';
import { useMousePosition } from '../hooks/useMousePosition';

export const CursorEffect = () => {
  const { position, isVisible } = useMousePosition();

  return (
    <>
      {/* Main cursor glow */}
      {isVisible && (
        <div
          className="fixed w-8 h-8 pointer-events-none z-50"
          style={{
            left: `${position.x - 16}px`,
            top: `${position.y - 16}px`,
            transition: 'all 0.1s ease-out',
            background: 'radial-gradient(circle, rgba(0, 212, 170, 0.4) 0%, rgba(0, 212, 170, 0) 70%)',
            borderRadius: '50%',
            boxShadow: '0 0 20px rgba(0, 212, 170, 0.6)',
          }}
        />
      )}

      {/* Trail effect */}
      {isVisible && (
        <div
          className="fixed w-2 h-2 pointer-events-none z-40 rounded-full"
          style={{
            left: `${position.x - 4}px`,
            top: `${position.y - 4}px`,
            background: 'rgba(244, 162, 97, 0.6)',
            boxShadow: '0 0 10px rgba(244, 162, 97, 0.8)',
            transition: 'all 0.05s ease-out',
          }}
        />
      )}
    </>
  );
};
