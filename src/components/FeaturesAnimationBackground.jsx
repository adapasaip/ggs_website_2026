import React, { useEffect, useRef } from 'react';
import { tsParticles } from '@tsparticles/engine';
import { loadAll } from '@tsparticles/all';

/**
 * FeaturesAnimationBackground - Interactive particle animation with repulse and push modes
 * Features: Hover repulse effect, click push effect, opacity animation, proper cleanup
 */
const FeaturesAnimationBackground = ({ containerId = 'features-animation-particles' }) => {
  const containerRef = useRef(null);
  const particlesInitialized = useRef(false);

  useEffect(() => {
    const initParticles = async () => {
      if (particlesInitialized.current) return;

      try {
        await loadAll(tsParticles);

        if (containerRef.current && containerRef.current.id) {
          const container = containerRef.current;
          if (!container.offsetParent) {
            console.log('Container not visible yet, retrying...');
            setTimeout(initParticles, 100);
            return;
          }

          await tsParticles.load({
            id: containerRef.current.id,
            options: {
              fpsLimit: 60,
              background: {
                color: 'transparent',
              },
              interactivity: {
                events: {
                  onClick: { enable: true, mode: 'push' },
                  onHover: {
                    enable: true,
                    mode: 'repulse',
                    parallax: { enable: false, force: 60, smooth: 10 }
                  },
                  resize: true
                },
                modes: {
                  push: { quantity: 4 },
                  repulse: { distance: 200, duration: 0.4 }
                }
              },
              particles: {
                color: { value: '#a5f3fc' },
                move: {
                  direction: 'none',
                  enable: true,
                  outModes: 'out',
                  random: false,
                  speed: 2,
                  straight: false
                },
                number: {
                  density: {
                    enable: true,
                    area: 800
                  },
                  value: 80
                },
                opacity: {
                  animation: {
                    enable: true,
                    speed: 0.05,
                    sync: true,
                    startValue: 'max',
                    count: 1,
                    destroy: 'min'
                  },
                  value: {
                    min: 0,
                    max: 0.5
                  }
                },
                shape: {
                  type: 'circle'
                },
                size: {
                  value: { min: 1, max: 5 }
                }
              },
              detectRetina: true,
            },
          });

          particlesInitialized.current = true;
        }
      } catch (error) {
        console.error('Error initializing particles:', error);
      }
    };

    // Small delay to ensure DOM is ready
    const timer = setTimeout(initParticles, 100);

    // Cleanup function that properly handles tsParticles
    return () => {
      clearTimeout(timer);
      // Don't destroy particles on unmount to keep animation alive during navigation
      // tsParticles will handle the lifecycle
    };
  }, [containerId]);

  return (
    <div
      ref={containerRef}
      id={containerId}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
      style={{
        width: '100%',
        height: '100%',
        pointerEvents: 'auto',
      }}
    />
  );
};

export default FeaturesAnimationBackground;
