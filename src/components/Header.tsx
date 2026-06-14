import React, { useState } from 'react';
import { Trophy, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onWhistleBlow: () => void;
}

export default function Header({ onWhistleBlow }: HeaderProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-csk-gold text-white border-b-4 border-csk-blue shadow-[0px_4px_10px_rgba(0,0,0,0.15),4px_4px_0px_0px_#2f5ea2] flex justify-between items-center px-4 md:px-8 py-3">
      {/* Brand Logo & Name */}
      <div className="flex items-center gap-3">
        <div className="p-1 bg-csk-yellow rounded-sm flex items-center justify-center border border-csk-blue">
          <Trophy className="w-6 h-6 text-csk-blue animate-bounce" />
        </div>
        <div className="flex flex-col">
          <h1 className="font-headline text-2xl md:text-3xl text-csk-yellow tracking-tighter uppercase leading-none">
            CHENNAI SUPER KINGS
          </h1>
          <span className="text-[10px] uppercase tracking-widest text-[#d6e3ff] leading-none mt-0.5">
            Official Fan Experience
          </span>
        </div>
      </div>

      {/* Whistle Podu Button */}
      <button
        id="btn-whistle-header"
        onClick={onWhistleBlow}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="font-sans font-bold text-xs md:text-sm tracking-wider bg-csk-blue hover:bg-csk-darkblue text-white px-4 py-2 border-2 border-csk-yellow block-shadow-hover transition-all relative overflow-hidden"
      >
        <span className="relative z-10 flex items-center gap-1.5 uppercase">
          <Volume2 className={`w-4 h-4 ${isHovered ? 'animate-bounce' : ''}`} />
          Whistle Podu
        </span>
        <motion.div
          className="absolute inset-0 bg-csk-yellow opacity-10"
          animate={{
            scale: isHovered ? [1, 1.5, 1] : 1,
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
        />
      </button>
    </header>
  );
}
