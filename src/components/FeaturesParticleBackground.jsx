import React, { useEffect, useRef } from 'react';
import { tsParticles } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';

const FeaturesParticleBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const initParticles = async () => {
      try {
        await loadSlim(tsParticles);
        
        if (containerRef.current) {
          await tsParticles.load('features-particles', {
            background: {
              color: 'transparent',
            },
            fullScreen: false,
            detectRetina: true,
            particles: {
              color: {
                value: ['#00d4ff', '#00a3ff', '#ffffff'],
              },
              move: {
                enable: true,
                speed: { min: 0.5, max: 2 },
                direction: 'random',
                random: true,
                straight: false,
                outModes: {
                  default: 'bounce',
                },
                bounce: true,
              },
              number: {
                value: 35,
              },
              opacity: {
                value: 0.7,
                animation: {
                  enable: true,
                  minimumValue: 0.4,
                  speed: 1,
                  sync: false,
                },
              },
              shape: {
                type: 'circle',
              },
              size: {
                value: { min: 4, max: 10 },
                animation: {
                  enable: true,
                  minimumValue: 3,
                  speed: 2,
                  sync: false,
                },
              },
              links: {
                enable: true,
                distance: 120,
                color: '#00d4ff',
                opacity: 0.4,
                width: 1.5,
              },
            },
            interactivity: {
              detectsOn: 'canvas',
              events: {
                onHover: {
                  enable: true,
                  mode: 'grab',
                },
                onClick: {
                  enable: true,
                  mode: 'push',
                },
                resize: true,
              },
              modes: {
                grab: {
                  distance: 140,
                  links: {
                    opacity: 0.5,
                  },
                },
                push: {
                  quantity: 4,
                },
              },
            },
          });
        }
      } catch (error) {
        console.error('Particle initialization error:', error);
      }
    };

    initParticles();
  }, []);

  return (
    <div
      ref={containerRef}
      id="features-particles"
      className="absolute inset-0 z-0"
    />
  );
};

export default FeaturesParticleBackground;
