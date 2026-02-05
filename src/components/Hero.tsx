import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Heart } from 'lucide-react';

export const Hero: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      titleRef.current,
      { opacity: 0, scale: 0.8, y: 50 },
      { opacity: 1, scale: 1, y: 0, duration: 1.5, ease: "power3.out" }
    ).fromTo(
      subRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
      "-=1"
    );
  }, []);

  return (
    <div className="flex flex-col items-center justify-center text-rose-50 drop-shadow-lg">
      <h1
        ref={titleRef}
        className="font-['Great_Vibes'] text-6xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-100 to-rose-300 leading-tight pb-4"
        style={{ textShadow: "0 0 30px rgba(225, 29, 72, 0.5)" }}
      >
        Happy Valentine's Day
      </h1>
      <p
        ref={subRef}
        className="mt-3 mb-5 text-lg md:text-xl font-light tracking-widest text-rose-200 flex items-center gap-2 font-['Quicksand']"
      >
        <span className="h-px w-8 bg-rose-400/50"></span>
        For My Curvy girl Roaa🫦
        <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
        <span className="h-px w-8 bg-rose-400/50"></span>
      </p>
      <br />
    </div>
  );
};