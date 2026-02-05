import React, { useEffect } from 'react';
import { motion, AnimatePresence, type Variants} from 'framer-motion';
import { X, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface LetterProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Letter: React.FC<LetterProps> = ({ isOpen, onClose }) => {

  // Confetti effect
  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;

    const timer = setTimeout(() => {
      if (cancelled) return;

      const colors = ['#e11d48', '#be123c', '#fb7185', '#ffffff'];

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors,
        zIndex: 1000,
      });

      const duration = 3000;
      const end = Date.now() + duration;

      (function frame() {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors,
          zIndex: 1000,
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors,
          zIndex: 1000,
        });

        if (Date.now() < end) requestAnimationFrame(frame);
      })();
    }, 5000);

    // Accessibility + scroll lock
    document.body.style.overflow = 'hidden';

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleEsc);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  const containerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8, y: 100 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut', delay: 0.5 },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 100,
      transition: { duration: 0.5 },
    },
  };

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          initial={{ backgroundColor: 'rgba(0,0,0,0)' }}
          animate={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
          exit={{ backgroundColor: 'rgba(0,0,0,0)' }}
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative bg-[#fff0f3] w-full max-w-lg md:max-w-2xl min-h-[60vh] max-h-[90vh] rounded-xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Texture */}
            <div
              className="absolute inset-0 opacity-40 pointer-events-none"
              style={{
                backgroundImage:
                  'url("https://www.transparenttextures.com/patterns/paper.png")',
              }}
            />

            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-800 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Content */}
            <div className="relative z-10 flex-1 overflow-y-auto p-8 md:p-12 text-center flex flex-col items-center">

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, type: 'spring' }}
                className="mb-6"
              >
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center shadow-inner">
                  <Heart className="text-red-500 fill-red-500 w-8 h-8 animate-pulse" />
                </div>
              </motion.div>

              <div className="space-y-6">

                <motion.h2
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 1.2, duration: 0.8 }}
                  className="font-['Amiri'] text-4xl md:text-5xl text-rose-900"
                >
             للنص الي يخص
                </motion.h2>

                <motion.div
                  className="font-['Amiri'] text-xl md:text-2xl text-rose-950 leading-loose tracking-wide space-y-4"
                  initial="hidden"
                  animate="visible"
                  transition={{ staggerChildren: 0.8, delayChildren: 1.5 }}
                >
                  <motion.p variants={textVariants}>
                    بصي يا حبيبتي أنا مش بعرف أتكلم حلو قوي بس حقيقي وجودك في حياتي فرق معايا أكتر ما تتخيلي
                  </motion.p>

                  <motion.p variants={textVariants}>
                    وجودك في حياتي نعمة مش صدفة.
                  </motion.p>

                  <motion.p variants={textVariants}>
                    سنه عدت هوا اتخانقنا و اتصالحنا اكتر من مره و مش بنبطل نكش في بعض وانا عاوز نفضل كده علطول يا نكد قلبي
                  </motion.p>

                  <motion.p
                    variants={textVariants}
                    className="pt-4 font-bold text-rose-800"
                  >
                    بحبك من كل قلبي
                  </motion.p>
                </motion.div>
                <motion.div
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: 5 }}
                  className="pt-12 pb-4"
                >
                  <p className="font-['Aref_Ruqaa'] text-3xl text-rose-900">
                    على طول جنبك
                  </p>
                  <p className="font-['Aref_Ruqaa'] text-2xl text-rose-700 mt-2">
                    يا حبي
                  </p>
                </motion.div>

              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};