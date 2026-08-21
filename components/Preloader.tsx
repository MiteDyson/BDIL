"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time (e.g. fetching assets)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div 
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0B192C]"
        >
          {/* Radar Scanner Animation */}
          <div className="relative w-40 h-40 border-2 border-accent/40 rounded-full flex items-center justify-center overflow-hidden">
             {/* Concentric rings */}
             <div className="absolute inset-4 border border-accent/20 rounded-full"></div>
             <div className="absolute inset-10 border border-accent/20 rounded-full"></div>
             
             {/* Crosshairs */}
             <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-accent/30 -translate-x-1/2"></div>
             <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-accent/30 -translate-y-1/2"></div>
             
             {/* Rotating Sweeper */}
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
               className="absolute inset-0 rounded-full"
               style={{ background: 'conic-gradient(from 0deg at 50% 50%, transparent 270deg, rgba(226, 232, 240, 0.4) 360deg)' }}
             />
             
             {/* Blip */}
             <motion.div 
               animate={{ opacity: [0, 1, 0] }}
               transition={{ duration: 2, repeat: Infinity, times: [0, 0.1, 1] }}
               className="absolute top-1/4 left-3/4 w-2 h-2 bg-accent rounded-full shadow-[0_0_8px_#E2E8F0]"
             ></motion.div>
             <motion.div 
               animate={{ opacity: [0, 1, 0] }}
               transition={{ duration: 2, repeat: Infinity, delay: 0.5, times: [0, 0.1, 1] }}
               className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-accent rounded-full shadow-[0_0_8px_#E2E8F0]"
             ></motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="mt-8 text-accent font-mono text-sm tracking-[0.4em] font-semibold"
          >
            SECURING CONNECTION...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
