import React from 'react';
import { Trophy, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full px-4 py-8 flex flex-col items-center gap-4 bg-csk-charcoal text-[#fff5f1] border-t-4 border-csk-yellow mb-16 select-none mt-12">
      <div className="flex items-center gap-1.5 font-headline text-2xl text-csk-yellow uppercase tracking-tighter">
        <Trophy className="w-6 h-6 text-csk-yellow" />
        CHENNAI SUPER KINGS
      </div>
      
      {/* Links lists row */}
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-1">
        {[
          { text: 'Privacy Policy', hash: '#privacy' },
          { text: 'Terms of Use', hash: '#terms' },
          { text: 'Contact Us', hash: '#contact' },
          { text: 'Official Sponsors', hash: '#sponsors' }
        ].map((link, i) => (
          <a
            key={i}
            href={link.hash}
            className="font-sans text-xs font-bold uppercase tracking-wider text-csk-lightblue hover:text-csk-yellow transition-colors"
          >
            {link.text}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-1 mt-4 text-[10px] text-slate-400 font-sans tracking-wide">
        <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
        <span>© 2026 CHENNAI SUPER KINGS CRICKET LTD. ALL RIGHTS RESERVED.</span>
      </div>
    </footer>
  );
}
