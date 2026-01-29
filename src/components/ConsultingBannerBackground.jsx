import React, { useEffect, useRef } from 'react';
import { tsParticles } from '@tsparticles/engine';
import { loadAll } from '@tsparticles/all';

/**
 * ConsultingBannerBackground - Animated particle background using tsParticles
 * Features connected particles with smooth animations
 */
const ConsultingBannerBackground = () => {
  const containerRef = useRef(null);
  const particlesInitialized = useRef(false);

  useEffect(() => {
    const initParticles = async () => {
      if (particlesInitialized.current) return;

      try {
        await loadAll(tsParticles);

        // ConsultingBannerBackgroundInitialize particles in the container
        if (containerRef.current && containerRef.current.id) {
          // Ensure container has proper dimensions
          const container = containerRef.current;
          if (!container.offsetParent) {
            console.log('Container not visible yet, retrying...');
            setTimeout(initParticles, 100);
            return;
          }

          await tsParticles.load({
            id: containerRef.current.id,
            options: {
              fullScreen: {
                enable: false,
              },
              background: {
                color: 'transparent',
              },
              fpsLimit: 60,
              particles: {
                number: {
                  value: 100,
                  density: {
                    enable: false,
                  },
                },
                color: {
                  value: ['#ffffff', '#a5f3fc', '#06b6d4', '#e0f2fe'],
                },
                shape: {
                  type: ['circle', 'square'],
                },
                opacity: {
                  value: {
                    min: 0.1,
                    max: 0.8,
                  },
                  animation: {
                    enable: true,
                    speed: 1.5,
                    minimumValue: 0.1,
                  },
                },
                size: {
                  value: {
                    min: 2,
                    max: 5,
                  },
                  animation: {
                    enable: true,
                    speed: 2,
                    minimumValue: 2,
                  },
                },
                move: {
                  enable: true,
                  speed: {
                    min: 0.5,
                    max: 2.5,
                  },
                  direction: 'none',
                  random: false,
                  straight: false,
                  outModes: {
                    default: 'out',
                  },
                  attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200,
                  },
                },
                links: {
                  enable: true,
                  distance: 200,
                  color: '#06b6d4',
                  opacity: 0.4,
                  width: 1.5,
                  frequency: 3,
                },
              },
              interactivity: {
                events: {
                  onHover: {
                    enable: true,
                    mode: 'grab',
                  },
                  onClick: {
                    enable: true,
                    mode: 'push',
                  },
                },
                modes: {
                  grab: {
                    distance: 220,
                    links: {
                      opacity: 0.7,
                    },
                  },
                  push: {
                    quantity: 6,
                  },
                },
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

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="consulting-banner-particles"
      className="absolute inset-0 w-full h-full overflow-hidden"
      style={{
        width: '100%',
        height: '100%',
      }}
    />
  );
};

export default ConsultingBannerBackground;
