import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Generate random balloons
const BALLOON_COUNT = 15;
const PARTICLE_COUNT = 30;

interface Balloon {
  id: number;
  x: number;
  scale: number;
  duration: number;
  delay: number;
  color: string;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export const Background: React.FC = () => {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Initialize balloons
    const newBalloons: Balloon[] = Array.from({ length: BALLOON_COUNT }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      scale: 0.5 + Math.random() * 0.8,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * -20,
      color: Math.random() > 0.6 ? '#e11d48' : Math.random() > 0.5 ? '#be123c' : '#fb7185',
    }));
    setBalloons(newBalloons);

    // Initialize dust/heart particles
    const newParticles: Particle[] = Array.from({ length: PARTICLE_COUNT }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 4,
      duration: 3 + Math.random() * 5,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      {/* Gradient Overlay for vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.6)_100%)] z-[1]" />

      {/* Particles */}
      {particles.map((p) => (
        <motion.div
          key={`particle-${p.id}`}
          className="absolute rounded-full bg-pink-200/20 blur-[1px]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            opacity: [0, 0.5, 0],
            y: [0, -50],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Heart Balloons */}
      {balloons.map((b) => (
        <motion.div
          key={`balloon-${b.id}`}
          className="absolute bottom-[-150px] z-0"
          style={{
            left: `${b.x}%`,
            color: b.color,
          }}
          initial={{ y: 0 }}
          animate={{ y: "-120vh" }}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            delay: b.delay,
            ease: "linear",
          }}
        >
          {/* Heart SVG */}
          <div 
            style={{ transform: `scale(${b.scale})` }} 
            className="relative opacity-90 hover:opacity-100 transition-opacity"
          >
            <svg
              width="70"
              height="85"
              viewBox="0 0 100 120"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-2xl"
            >
              {/* Main Heart Shape */}
              <path 
                d="M50 95.5C25.5 82 5 61.5 5 40C5 23 19 9.5 36.5 9.5C45.5 9.5 50 16.5 50 16.5C50 16.5 54.5 9.5 63.5 9.5C81 9.5 95 23 95 40C95 61.5 74.5 82 50 95.5Z" 
              />
              
              {/* Knot / String */}
              <path 
                d="M50 95.5V120" 
                stroke="rgba(255,255,255,0.4)" 
                strokeWidth="2" 
              />
              {/* Tiny knot detail */}
              <path
                d="M48 98 L52 94 M48 94 L52 98"
                stroke="rgba(255,255,255,0.4)"
                strokeWidth="1.5"
              />

              {/* Reflection/Shine (Curved to match the heart lobe) */}
              <path 
                d="M20 35 Q 30 20 45 28" 
                stroke="rgba(255,255,255,0.3)" 
                strokeWidth="4" 
                strokeLinecap="round" 
              />
            </svg>
          </div>
        </motion.div>
      ))}
    </div>
  );
};