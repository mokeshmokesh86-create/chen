import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onBuyTickets: () => void;
  onWhistleBlow: () => void;
}

export default function Hero({ onBuyTickets, onWhistleBlow }: HeroProps) {
  return (
    <section className="relative h-[650px] md:h-[720px] w-full bg-csk-yellow overflow-hidden flex items-end justify-center pb-12 speed-lines border-b-4 border-csk-blue">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0 select-none">
        <img
          className="w-full h-full object-cover grayscale opacity-25 mix-blend-overlay"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKTTJrv20OFqkK7lvJHSnsfVFmJ7LfsPUw2QB_uo915T0j_d43BIvSJrYj66EdRsZv2-LKYnAsmWWm19G7AJm8dADhJiswAps8porTmpaUL788PqS6zxYDJNEusXnfpb5avkqgmRFC9gcuxbMlqkC-jPKI6KBlnKDGwDEdCIrxgxIx6EimPwHb-gqvKUduoGf-hutYSwEmiuKuDJpoirkMng6lvDQPyV4JoYaGT0HdJde4a1NQnYhRh5PAlDaj5Qv5R7KegkGyGGV5"
          alt="Chennai Super Kings Majestic Lion Aura"
          referrerPolicy="no-referrer"
        />
        {/* Yellow mask gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-csk-yellow via-transparent to-transparent z-10" />
      </div>

      <div className="relative z-20 px-6 text-center max-w-2xl mx-auto flex flex-col items-center">
        {/* Flashy Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 bg-csk-blue text-white px-2.5 py-1 text-xs font-bold uppercase tracking-widest flex items-center gap-1 border-2 border-white rounded shadow-md"
        >
          <Sparkles className="w-3.5 h-3.5 text-csk-yellow" />
          M.A. Chidambaram Stadium Fortress
        </motion.div>

        {/* Title */}
        <h2 className="font-headline text-5xl sm:text-6xl md:text-8xl text-csk-blue uppercase italic tracking-tighter drop-shadow-lg leading-none">
          WHISTLE PODU
        </h2>
        
        {/* Subtitle */}
        <p className="font-headline text-xl sm:text-2xl text-csk-charcoal mt-3 uppercase tracking-normal max-w-md mx-auto">
          The Pride of Chennai Returns
        </p>

        {/* Action Button: BUY TICKETS */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full justify-center">
          <button
            id="btn-hero-buy-tickets"
            onClick={onBuyTickets}
            className="w-full sm:w-auto bg-csk-blue hover:bg-csk-darkblue text-white font-headline text-xl uppercase px-12 py-4 border-2 border-white block-shadow block-shadow-hover transition-all flex items-center justify-center gap-2"
          >
            Buy Tickets
            <ArrowRight className="w-5 h-5 text-csk-yellow" />
          </button>
          
          <button
            id="btn-hero-whistle"
            onClick={onWhistleBlow}
            className="w-full sm:w-auto bg-white hover:bg-csk-darkbg text-csk-blue font-headline text-xl uppercase px-8 py-4 border-2 border-csk-blue block-shadow block-shadow-hover transition-all"
          >
            Blow the Whistle! 🎺
          </button>
        </div>
      </div>
      
      {/* Absolute floating decorations */}
      <div className="absolute -left-10 top-20 w-48 h-48 opacity-10 pointer-events-none select-none">
        <div className="text-csk-blue font-headline text-9xl">CSK</div>
      </div>
    </section>
  );
}
