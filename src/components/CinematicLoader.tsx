import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function CinematicLoader() {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('smr_intro_seen') !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('smr_intro_seen', '1');
      } catch {
        // ignore storage restrictions
      }
    }, 850);
    return () => window.clearTimeout(timer);
  }, [visible]);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem('smr_intro_seen', '1');
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] bg-[#FAF7F0] flex flex-col items-center justify-center p-6 select-none"
          aria-label="SMR Modulars loading introduction"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-16 h-16 rounded-2xl border border-gold/50 bg-gold/10 flex items-center justify-center mb-5 shadow-medium">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#9A6B16" strokeWidth="1.6">
                <path d="M4 18V6L12 11L20 6V18" strokeLinejoin="round" />
                <path d="M4 18L12 13L20 18" strokeOpacity="0.55" />
              </svg>
            </div>
            <p className="font-serif tracking-[0.26em] text-2xl sm:text-3xl font-bold text-[#1C1917]">
              SMR <span className="text-gold">MODULARS</span>
            </p>
            <p className="font-mono text-[11px] tracking-[0.28em] text-[#8C6115] uppercase mt-2">
              Beyond Interiors. Beyond Imagination.
            </p>
            <div className="w-44 h-[2px] bg-gold/20 rounded-full overflow-hidden mt-6">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.75, ease: 'easeInOut' }}
                className="h-full w-full bg-gold"
              />
            </div>
            <button
              type="button"
              onClick={dismiss}
              className="mt-6 text-[11px] font-mono uppercase tracking-widest text-[#57534E] hover:text-[#1C1917] cursor-pointer"
            >
              Enter Showroom →
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
