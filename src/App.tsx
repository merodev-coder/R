import React, { useState } from 'react';
import { Background } from './components/Background';
import { Hero } from './components/Hero';
import { Envelope } from './components/Envelope';
import { MusicControl } from './components/MusicControl';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-red-950 via-rose-900 to-red-950 flex flex-col items-center justify-center">
      {/* Ambient Background Effects */}
      <Background />

      {/* Main Content Layer */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 flex flex-col items-center justify-center h-full">
        
        {/* Hero Text - Fades out when envelope opens to focus on letter */}
        <AnimatePresence>
          {!isEnvelopeOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50, scale: 0.9 }}
              transition={{ duration: 0.8 }}
              className="absolute top-[15%] w-full text-center pointer-events-none"
            >
              <Hero />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Envelope */}
        <div className="mt-12 md:mt-0">
          <Envelope 
            isOpen={isEnvelopeOpen} 
            setIsOpen={setIsEnvelopeOpen} 
          />
        </div>
      </div>

      {/* Music Toggle */}
      <MusicControl />
      
      {/* Footer Credit */}
      <div className="absolute bottom-4 text-rose-300/40 text-xs font-light tracking-widest uppercase">
        Made with Love
      </div>
    </div>
  );
};

export default App;