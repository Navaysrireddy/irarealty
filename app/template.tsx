'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Preloader from './components/ui/PreLoader'; // Verify filename (Preloader vs PreLoader)
import ScrollFix from './components/utils/ScrollFix';
// IMPORT Navbar and Footer HERE
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function Template({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Lock scroll
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      setLoading(false);
      // Unlock scroll
      document.body.style.overflow = 'auto';
    }, 200);

    return () => {
        clearTimeout(timer);
        document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <>
      <ScrollFix />
      
      <AnimatePresence mode="wait">
        {loading ? (
          // 1. IF LOADING: Only show the Preloader (Solid White)
          // The Footer does not exist in the DOM yet, so browser can't scroll to it.
          <Preloader key="loader" />
        ) : (
          // 2. IF NOT LOADING: Render the Website Structure
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col min-h-screen w-full"
          >
            <Navbar />
            
            <main className="flex-grow w-full relative">
              {children}
            </main>
            
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}