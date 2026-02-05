import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { Letter } from './Letter';

interface EnvelopeProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Envelope: React.FC<EnvelopeProps> = ({ isOpen, setIsOpen }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const topFlapRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // 1. Idle Floating Animation
  useEffect(() => {
    if (!isOpen && !isAnimating) {
      gsap.to(wrapperRef.current, {
        y: "-=15",
        rotation: 2,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    } else {
      gsap.killTweensOf(wrapperRef.current);
    }
  }, [isOpen, isAnimating]);

  const handleOpen = () => {
    if (isOpen || isAnimating) return;
    setIsAnimating(true);

    const tl = gsap.timeline({
      onComplete: () => {
        setIsOpen(true);
        setIsAnimating(false);
      }
    });

    tl.to(wrapperRef.current, {
      y: 0,
      rotation: 0,
      scale: 1.1,
      duration: 0.5,
      ease: "back.out(1.7)"
    })
    // 1. Open top flap with 3D rotation
    .to(topFlapRef.current, {
      rotateX: 180,
      duration: 0.7,
      ease: "power2.inOut",
    })
    // Change z-index mid-animation so flap goes behind
    .set(topFlapRef.current, { zIndex: 0 })
    // 2. Letter pop out + slight tilt for realism
    .to(letterRef.current, {
      y: -180,
      z: 50,
      rotation: -2,
      scale: 1.05,
      duration: 0.8,
      ease: "power3.out",
    }, "-=0.2")
    // 3. Final "vignette" zoom
    .to(wrapperRef.current, {
      opacity: 0,
      scale: 1.5,
      duration: 0.4,
      ease: "power2.in"
    });
  };

  const handleClose = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!isOpen || isAnimating) return;
    setIsAnimating(true);
    setIsOpen(false);

    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false)
    });

    tl.to(wrapperRef.current, { opacity: 1, scale: 1, duration: 0.3 })
      .to(letterRef.current, {
        y: 0,
        z: 0,
        rotation: 0,
        scale: 1,
        duration: 0.6,
        ease: "power2.in"
      })
      .set(topFlapRef.current, { zIndex: 30 })
      .to(topFlapRef.current, {
        rotateX: 0,
        duration: 0.5,
        ease: "power2.inOut"
      });
  };

  return (
    <>
      <div 
        ref={wrapperRef}
        className={`mt-20 relative perspective-1000 w-[300px] h-[200px] md:w-[350px] md:h-[240px] 
          ${!isOpen && 'cursor-pointer group'}`}
        onClick={handleOpen}
      >
        {/* Dynamic Glow Shadow */}
        <div className="absolute inset-0 bg-rose-500/20 rounded-lg blur-2xl group-hover:bg-rose-500/40 transition-all duration-500 transform translate-y-8 scale-90" />

        <div ref={containerRef} className="relative w-full h-full preserve-3d transition-transform duration-500 group-hover:rotate-x-12">
          
          {/* Back of Envelope */}
          <div className="absolute inset-0 bg-[#bd2846] rounded-lg shadow-2xl" />

          {/* Letter Peek */}
          <div 
            ref={letterRef}
            className="absolute left-[5%] right-[5%] top-[10%] bottom-[5%] bg-white rounded-md shadow-lg z-[5] flex flex-col p-6 space-y-2"
          >
             <div className="h-2 bg-rose-100 rounded-full w-full" />
             <div className="h-2 bg-rose-100 rounded-full w-5/6" />
             <div className="h-2 bg-rose-100 rounded-full w-4/6" />
          </div>

          {/* Side Flaps */}
          <div className="absolute inset-0 z-[20] pointer-events-none">
             <div style={{ clipPath: 'polygon(0 0, 0% 100%, 50% 50%)' }} className="absolute inset-0 bg-[#d63456] rounded-l-lg shadow-md" />
             <div style={{ clipPath: 'polygon(100% 0, 100% 100%, 50% 50%)' }} className="absolute inset-0 bg-[#c82e4e] rounded-r-lg shadow-md" />
          </div>

          {/* Bottom Flap */}
          <div className="absolute inset-0 z-[25] pointer-events-none">
             <div style={{ clipPath: 'polygon(0 100%, 100% 100%, 50% 50%)' }} className="absolute inset-0 bg-[#e63f66] rounded-b-lg shadow-inner" />
          </div>

          {/* Top Flap */}
          <div 
            ref={topFlapRef}
            className="absolute top-0 left-0 w-full h-full z-[30] origin-top preserve-3d"
          >
             <div style={{ clipPath: 'polygon(0 0, 100% 0, 50% 50%)' }} className="w-full h-full bg-[#f45d7e] rounded-t-lg shadow-sm" />
          </div>

          {/* Wax Seal - With Hover Wiggle */}
          <div 
            className={`absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[40] transition-all duration-300
              ${isOpen ? 'opacity-0 scale-50' : 'opacity-100 scale-100 group-hover:scale-110'}`}
          >
             <div className="w-14 h-14 bg-red-800 rounded-full border-4 border-red-700 shadow-xl flex items-center justify-center rotate-[-5deg]">
                <span className="font-['Great_Vibes'] text-xl text-rose-200 select-none">Love</span>
             </div>
          </div>
        </div>
      </div>

      <Letter isOpen={isOpen} onClose={handleClose} />
    </>
  );
};  