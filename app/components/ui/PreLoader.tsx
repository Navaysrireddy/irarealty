'use client';

import Image from "next/image";
import { motion } from "framer-motion";

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-9999 flex items-center justify-center bg-white"
    >
      <div className="relative w-30 h-30 flex items-center justify-center">
        
        {/* 12 Spinning Dots */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 left-0 w-full h-full"
            style={{ transform: `rotate(${i * 30}deg)` }}
          >
            {/* <div
              className="w-3 h-3 bg-[#3A0E47] rounded-full mx-auto mt-0 animate-spin-fade"
              style={{ 
                animationDelay: `-${1.2 - (i * 0.1)}s` 
              }}
            /> */}
          </div>
        ))}

        {/* Center Logo */}
       
          
            {/* Make sure this image exists in your /public folder */}
            
      <img
        src="https://irarealty.in/static/media/Loading.ee31ead273f784c48280.gif"
        alt="Loading..."
     className="w-30 h-50 mb-4 "
      />
          </div>
     
        

    </motion.div>
  );
}