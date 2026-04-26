'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function AnimatedBackground() {
  const [mounted, setMounted] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 1920, height: 1080 });

  useEffect(() => {
    setMounted(true);
    setDimensions({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () =>
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const shapes = [
    { size: 350, delay: 0,   duration: 20, color: 'rgba(186, 230, 253, 0.18)' },
    { size: 220, delay: 2,   duration: 15, color: 'rgba(2, 132, 199, 0.09)'   },
    { size: 420, delay: 4,   duration: 25, color: 'rgba(125, 211, 252, 0.12)' },
    { size: 160, delay: 1,   duration: 18, color: 'rgba(186, 230, 253, 0.20)' },
    { size: 280, delay: 3,   duration: 22, color: 'rgba(14, 165, 233, 0.08)'  },
    { size: 190, delay: 5,   duration: 17, color: 'rgba(56, 189, 248, 0.14)'  },
    { size: 310, delay: 1.5, duration: 23, color: 'rgba(186, 230, 253, 0.10)' },
    { size: 130, delay: 6,   duration: 14, color: 'rgba(2, 132, 199, 0.11)'   },
  ];

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {shapes.map((shape, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full blur-3xl"
          style={{ width: shape.size, height: shape.size, background: shape.color }}
          initial={{
            x: Math.random() * dimensions.width,
            y: Math.random() * dimensions.height,
          }}
          animate={{
            x: [
              Math.random() * dimensions.width,
              Math.random() * dimensions.width,
              Math.random() * dimensions.width,
            ],
            y: [
              Math.random() * dimensions.height,
              Math.random() * dimensions.height,
              Math.random() * dimensions.height,
            ],
            scale: [1, 1.35, 0.85, 1],
            opacity: [0.3, 0.7, 0.4, 0.3],
          }}
          transition={{ duration: shape.duration, delay: shape.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(186,230,253,0.55) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(2,132,199,0.28) 0%, transparent 70%)' }}
        animate={{ scale: [1.3, 1, 1.3], opacity: [0.4, 0.2, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-2/3 left-1/2 w-72 h-72 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.22) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.4, 0.2], x: [-30, 30, -30] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M 60 0 L 0 0 0 60' fill='none' stroke='%230284C7' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
}
