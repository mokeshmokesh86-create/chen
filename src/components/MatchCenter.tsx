import React, { useState } from 'react';
import { Match } from '../types';
import { MATCHES } from '../data';
import { Zap, Volume2, Trophy, Clock, MapPin, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MatchCenterProps {
  onBuyTickets: () => void;
  onWhistle: () => void;
}

export default function MatchCenter({ onBuyTickets, onWhistle }: MatchCenterProps) {
  const liveMatch = MATCHES.find(m => m.status === 'LIVE') || MATCHES[0];
  const completedMatches = MATCHES.filter(m => m.status === 'COMPLETED');

  // Interactive Cheer state
  const [cskCheerRating, setCskCheerRating] = useState(82);
  const [cheerCount, setCheerCount] = useState(1208);
  const [showCheerEffect, setShowCheerEffect] = useState(false);
  const [commentaryLine, setCommentaryLine] = useState("Last bowl: Dhoni smashed a massive helicopter shot over deep midwicket for 6 runs!");

  const handleCheer = () => {
    onWhistle();
    setCskCheerRating(prev => Math.min(prev + 1, 100));
    setCheerCount(prev => prev + 1);
    setShowCheerEffect(true);
    setTimeout(() => setShowCheerEffect(false), 900);

    const commentaries = [
      "Dhoni sends it flying directly into the MS Dhoni Stand! 6 runs!",
      "Superb carrom bowl from our spinners! Dot ball!",
      "STUMPED! Beautiful coordination behind the stumps!",
      "Out of the stadium! That was estimated at 112 meters!",
      "Jadeja flies to his left to save an absolute certain boundary! What athletic magic!",
      "The crowd is chanting DHONI DHONI at over 120 decibels!",
      "A gorgeous cover drive by our opener, pure class!"
    ];
    const randomIndex = Math.floor(Math.random() * commentaries.length);
    setCommentaryLine(commentaries[randomIndex]);
  };

  return (
    <section className="px-4 py-8 bg-csk-bg">
      {/* Title block */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-headline text-3xl text-csk-blue uppercase flex items-center gap-2">
          <span className="w-3 h-8 bg-csk-blue block" />
          Match Center
        </h3>
        <span className="flex items-center gap-1.5 text-red-600 font-sans font-bold text-xs tracking-wider animate-pulse bg-red-50 px-2 py-1 border border-red-200 rounded">
          <span className="w-2.5 h-2.5 bg-red-600 rounded-full inline-block animate-ping mr-0.5" />
          LIVE NOW
        </span>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main Scorecard card */}
        <div className="md:col-span-2 bg-white border-2 border-csk-blue p-6 rounded-sm block-shadow relative overflow-hidden">
          {/* Tournament Header */}
          <div className="absolute top-0 right-0 px-4 py-1.5 bg-csk-blue text-white font-sans text-xs font-bold tracking-widest uppercase">
            {liveMatch.matchNumber}
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center mt-4">
            {/* CSK info */}
            <div className="text-center flex-1 flex flex-col items-center">
              <div className="relative group p-1 bg-csk-yellow/10 rounded-full border border-dashed border-csk-blue/20 mb-2">
                <img
                  className="w-20 h-20 object-contain"
                  src={liveMatch.team1Logo}
                  alt="Chennai Super Kings Mascot"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-headline text-3xl text-csk-blue">CSK</span>
              {liveMatch.team1Score && (
                <div className="font-headline text-2xl text-csk-yellow bg-csk-blue px-3 py-1 rounded border border-csk-blue mt-1 inline-block">
                  {liveMatch.team1Score}
                </div>
              )}
            </div>

            {/* VS section */}
            <div className="text-center px-6 py-4 flex flex-col items-center">
              <span className="font-headline text-4xl text-csk-blue italic tracking-tighter">VS</span>
              <div className="font-sans font-bold text-sm text-csk-gray-text mt-2 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {liveMatch.time}
              </div>
              <span className="text-[11px] font-bold text-red-600 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-full mt-3 block">
                Chasing 183
              </span>
            </div>

            {/* MI Info */}
            <div className="text-center flex-1 flex flex-col items-center">
              <div className="p-1 bg-blue-50 rounded-full border border-dashed border-blue-200 mb-2">
                <img
                  className="w-20 h-20 object-contain"
                  src={liveMatch.team2Logo}
                  alt="Mumbai Indians Mascot"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-headline text-3xl text-csk-blue">MI</span>
              {liveMatch.team2Score && (
                <div className="font-headline text-2xl text-csk-blue bg-white px-3 py-1 rounded border-2 border-csk-blue mt-1 inline-block">
                  {liveMatch.team2Score}
                </div>
              )}
            </div>
          </div>

          {/* Stadium Details Footer */}
          <div className="border-t-2 border-dashed border-csk-lightblue pt-4 mt-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-csk-gray-text text-sm">
                <MapPin className="w-4 h-4 text-csk-blue" />
                <span>{liveMatch.venue}</span>
              </div>
              
              {/* Score breakdown helper */}
              <div className="text-sm font-bold text-csk-blue bg-csk-yellow/20 px-3 py-1 border border-csk-yellow rounded">
                🚀 {liveMatch.resultSummary}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Cheering Fan Widget */}
        <div className="bg-white border-2 border-csk-blue p-5 rounded-sm block-shadow flex flex-col justify-between">
          <div>
            <h4 className="font-headline text-lg text-csk-blue uppercase mb-2 flex items-center gap-1.5">
              <Zap className="w-4 h-4 fill-csk-yellow text-csk-blue" />
              Fortress Cheer Meter
            </h4>
            <p className="text-xs text-csk-gray-text leading-relaxed">
              Whistle to boost CSKs digital cheer army! Every click roars across our interactive board.
            </p>

            {/* Cheer bar */}
            <div className="mt-4 bg-csk-bg rounded h-6 border-2 border-csk-blue relative overflow-hidden">
              <motion.div
                className="bg-csk-yellow h-full border-r-2 border-csk-blue"
                style={{ width: `${cskCheerRating}%` }}
                initial={{ width: '0%' }}
                animate={{ width: `${cskCheerRating}%` }}
                transition={{ type: 'spring', stiffness: 80 }}
              />
              <span className="absolute inset-0 flex items-center justify-between px-3 text-xs font-bold text-csk-blue">
                <span>CSK {cskCheerRating}%</span>
                <span>MI {100 - cskCheerRating}%</span>
              </span>
            </div>

            <div className="text-center mt-3 text-sm font-bold text-csk-blue">
              🔊 {cheerCount.toLocaleString()} Total Whistles Blown!
            </div>
          </div>

          {/* Interactive button element with animation on whistle click */}
          <div className="mt-5 relative">
            <AnimatePresence>
              {showCheerEffect && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5, y: 0 }}
                  animate={{ opacity: 1, scale: 1.2, y: -40 }}
                  exit={{ opacity: 0 }}
                  className="absolute left-1/2 -translate-x-1/2 text-lg font-headline text-csk-blue bg-csk-yellow border border-csk-blue px-3 py-1 rounded shadow-lg pointer-events-none z-10"
                >
                  WHISTLE!! 🦁🔔
                </motion.div>
              )}
            </AnimatePresence>

            <button
              id="btn-whistle-cheer"
              onClick={handleCheer}
              className="w-full bg-csk-yellow hover:bg-csk-darkyellow text-csk-blue font-headline text-lg uppercase py-3 border-2 border-csk-blue block-shadow block-shadow-hover transition-all flex items-center justify-center gap-2"
            >
              <Volume2 className="w-5 h-5" />
              Blow Cheer Whistle!
            </button>
          </div>
        </div>
      </div>

      {/* Commentary tick */}
      <div className="mt-6 bg-csk-blue text-white p-3.5 border-2 border-csk-blue flex items-center justify-between gap-4 block-shadow shadow-yellow">
        <div className="flex items-center gap-2">
          <span className="font-bold text-csk-yellow text-xs tracking-widest uppercase bg-csk-gold px-2 py-1 border border-csk-yellow rounded">
            Live Commentary
          </span>
          <span className="text-sm font-medium italic transition-all line-clamp-1">{commentaryLine}</span>
        </div>
        <button
          id="btn-stadium-tickets-promo"
          onClick={onBuyTickets}
          className="text-csk-yellow text-xs font-bold underline hover:text-white shrink-0 flex items-center gap-1"
        >
          Book seats <Sparkles className="w-3.5 h-3.5 shrink-0" />
        </button>
      </div>

      {/* Previous matches summary (completed scorecard) */}
      <div className="mt-8">
        <h4 className="font-headline text-lg text-csk-gray-text uppercase mb-4">Completed Matches</h4>
        <div className="grid sm:grid-cols-2 gap-4">
          {completedMatches.map((m) => (
            <div key={m.id} className="bg-white border-2 border-csk-darkbg p-4 rounded-sm hover:border-csk-blue/50 transition-all flex justify-between items-center">
              <div>
                <span className="text-[11px] font-bold text-csk-gray-text block mb-1">{m.matchNumber}</span>
                <span className="font-headline text-lg text-csk-blue flex items-center gap-1">
                  CSK <span className="text-secondary-container-foreground font-sans font-normal text-xs bg-csk-yellow/30 px-1 rounded">{m.team1Score}</span> 
                  <span className="text-sm italic font-sans font-bold text-csk-gray-text px-2">vs</span> 
                  GT <span className="text-slate-500 font-sans font-normal text-xs bg-slate-100 px-1 rounded">{m.team2Score}</span>
                </span>
                <span className="text-xs text-green-700 font-bold block mt-1">✓ {m.resultSummary}</span>
              </div>
              <Trophy className="w-8 h-8 text-csk-yellow shrink-0 filter drop-shadow" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
