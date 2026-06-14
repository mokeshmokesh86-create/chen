import React, { useState, useEffect } from 'react';
import { MATCHES } from '../data';
import { Match } from '../types';
import { Calendar, MapPin, Zap, Star, Filter, Heart, Clock, Search, Ticket } from 'lucide-react';
import { motion } from 'motion/react';

interface ScheduleSectionProps {
  onBookTickets: (matchId: string) => void;
  favorites: string[];
  onToggleFavorite: (matchId: string) => void;
}

export default function ScheduleSection({ onBookTickets, favorites, onToggleFavorite }: ScheduleSectionProps) {
  const [filter, setFilter] = useState<'ALL' | 'CHESTADIUM' | 'FAVORITES'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Countdown timer to the next upcoming match (Match 45 vs RCB)
  const [timeLeft, setTimeLeft] = useState({ days: 3, hours: 14, minutes: 28, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const filteredMatches = MATCHES.filter(match => {
    // Stage 1: Filter
    if (filter === 'CHESTADIUM' && !match.venue.includes('Chennai')) {
      return false;
    }
    if (filter === 'FAVORITES' && !favorites.includes(match.id)) {
      return false;
    }
    // Stage 2: Search Query query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        match.team2.toLowerCase().includes(q) ||
        match.venue.toLowerCase().includes(q) ||
        match.matchNumber.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="bg-csk-bg px-4 py-8">
      {/* Title */}
      <div className="mb-6">
        <h3 className="font-headline text-3xl text-csk-blue uppercase flex items-center gap-2">
          <span className="w-3 h-8 bg-csk-blue block" />
          Schedule & Fixtures
        </h3>
        <p className="text-xs text-csk-gray-text">
          Sync live fixtures of IPL 2026 Season. Don't miss a single ball of the Kings' campaign.
        </p>
      </div>

      {/* Countdown Hero strip */}
      <div className="bg-csk-blue text-white border-2 border-csk-blue block-shadow p-6 rounded-sm mb-8 relative overflow-hidden speed-lines">
        <div className="absolute right-4 top-4 opacity-5">
          <Calendar className="w-48 h-48 text-csk-yellow" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-center relative z-10">
          <div>
            <span className="bg-csk-yellow text-csk-blue px-2.5 py-1 text-xs font-bold uppercase tracking-widest border border-white inline-block mb-2">
              Next Lions Clash
            </span>
            <h4 className="font-headline text-2xl uppercase tracking-tighter text-white">
              CSK vs Royal Challengers Bengaluru
            </h4>
            <p className="text-xs text-csk-lightblue mt-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 shrink-0" /> M. Chinnaswamy Stadium, Bengaluru
            </p>
          </div>

          {/* Countdown Clock */}
          <div className="flex justify-center md:justify-start gap-3">
            {[
              { val: timeLeft.days, label: 'Days' },
              { val: timeLeft.hours, label: 'Hrs' },
              { val: timeLeft.minutes, label: 'Mins' },
              { val: timeLeft.seconds, label: 'Secs' }
            ].map((t, idx) => (
              <div key={idx} className="bg-csk-gold/50 border border-csk-yellow/50 p-2.5 rounded text-center min-w-[65px]">
                <div className="font-headline text-2xl text-csk-yellow">{String(t.val).padStart(2, '0')}</div>
                <div className="text-[10px] text-csk-lightblue font-sans uppercase tracking-widest">{t.label}</div>
              </div>
            ))}
          </div>

          <div className="text-center md:text-right">
            <button
              id="btn-countdown-book"
              onClick={() => onBookTickets('match-45')}
              className="bg-csk-yellow hover:bg-csk-darkyellow text-csk-blue font-headline text-lg uppercase px-6 py-3 border-2 border-csk-blue block-shadow-hover transition-all inline-flex items-center gap-2"
            >
              <Ticket className="w-5 h-5" /> Book Stand Seats
            </button>
          </div>
        </div>
      </div>

      {/* Controls: Search and Filters */}
      <div className="bg-white border-2 border-csk-blue p-4 rounded-sm block-shadow mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Filter buttons */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {[
            { id: 'ALL', label: 'All Fixtures' },
            { id: 'CHESTADIUM', label: 'Chepauk Fortress Only' },
            { id: 'FAVORITES', label: 'Starred Matches ★' }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id as any)}
              className={`px-3 py-1.5 font-sans font-bold text-xs uppercase tracking-wider border rounded transition-all ${
                filter === btn.id
                  ? 'bg-csk-blue text-white border-csk-blue'
                  : 'bg-csk-bg text-csk-blue border-csk-darkbg hover:bg-csk-darkbg/40'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Search bar input */}
        <div className="relative w-full md:w-72">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-csk-gray-text" />
          </span>
          <input
            type="text"
            placeholder="Search by team or stadium..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-sm border-2 border-csk-lightblue rounded focus:outline-none focus:border-csk-blue font-sans bg-csk-bg/40"
          />
        </div>
      </div>

      {/* Matches List Grid */}
      {filteredMatches.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-csk-lightblue text-center p-12 rounded">
          <Calendar className="w-12 h-12 text-csk-blue/50 mx-auto mb-2 animate-bounce" />
          <h5 className="font-headline text-lg text-csk-blue uppercase">No Matches Found</h5>
          <p className="text-xs text-csk-gray-text font-sans">
            Try resetting your search query or selecting a different fixture filter class.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredMatches.map((match) => {
            const isFav = favorites.includes(match.id);
            const isLive = match.status === 'LIVE';
            const isCompleted = match.status === 'COMPLETED';
            
            return (
              <div
                key={match.id}
                className={`bg-white border-2 p-5 rounded-sm block-shadow transition-all relative overflow-hidden flex flex-col md:flex-row items-center md:justify-between gap-4 ${
                  isLive ? 'border-red-500 shadow-[4px_4px_0px_0px_#ef4444]' : 'border-csk-blue'
                }`}
              >
                {/* Visual Status Indicator Strip */}
                <div className={`absolute top-0 left-0 right-0 h-1 ${isLive ? 'bg-red-500' : isCompleted ? 'bg-green-600' : 'bg-csk-blue'}`} />

                {/* Match Information block */}
                <div className="flex-1 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                  {/* Favourite Heart */}
                  <button
                    id={`btn-fav-match-${match.id}`}
                    onClick={() => onToggleFavorite(match.id)}
                    className="p-2 border border-csk-darkbg rounded bg-csk-bg hover:bg-csk-yellow/30 transition-all text-csk-blue"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : 'text-csk-gray-text'}`} />
                  </button>

                  <div>
                    <span className="text-[11px] font-sans font-bold text-csk-gray-text tracking-widest block uppercase">
                      {match.matchNumber}
                    </span>
                    <h5 className="font-headline text-xl text-csk-blue uppercase leading-snug mt-1">
                      CSK <span className="text-xs font-sans text-csk-gray-text font-normal px-1">versus</span> {match.team2}
                    </h5>
                    <p className="text-xs text-csk-gray-text mt-1 flex items-center justify-center sm:justify-start gap-1">
                      <MapPin className="w-3.5 h-3.5 text-csk-blue" />
                      {match.venue}
                    </p>
                  </div>
                </div>

                {/* Score or Timing stats Block */}
                <div className="text-center bg-csk-bg px-4 py-2.5 border-2 border-dashed border-csk-lightblue rounded min-w-[200px]">
                  {isLive ? (
                    <div>
                      <span className="text-[10px] text-red-600 font-bold tracking-widest block animate-pulse">CSK CHASE</span>
                      <div className="font-headline text-xl text-csk-blue">{match.team1Score}</div>
                      <span className="text-[10px] text-csk-gray-text font-sans block leading-none mt-1">MI: {match.team2Score}</span>
                    </div>
                  ) : isCompleted ? (
                    <div>
                      <span className="text-[10px] text-green-700 font-bold tracking-widest block">COMPLETED</span>
                      <div className="text-xs font-bold text-csk-blue">{match.resultSummary}</div>
                      <div className="text-[10px] text-csk-gray-text font-sans mt-0.5">CSK: {match.team1Score} | {match.team2}: {match.team2Score}</div>
                    </div>
                  ) : (
                    <div>
                      <span className="text-[10px] text-csk-blue font-bold tracking-widest block">UPCOMING CLASH</span>
                      <div className="font-headline text-lg text-csk-blue uppercase">{match.time}</div>
                      <span className="text-xs font-sans font-bold text-csk-gray-text block">{match.date}</span>
                    </div>
                  )}
                </div>

                {/* Dynamic Stand Book CTA */}
                <div className="shrink-0">
                  {isLive ? (
                    <button
                      id={`btn-schedule-cheer-${match.id}`}
                      onClick={() => onBookTickets(match.id)}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-headline text-sm uppercase px-5 py-2.5 border-2 border-white shadow-[2px_2px_0px_0px_rgba(0,0,0,0.15)] flex items-center justify-center gap-1.5"
                    >
                      <Zap className="w-4 h-4 text-csk-yellow animate-bounce" /> Cheer Live Score
                    </button>
                  ) : isCompleted ? (
                    <button
                      id={`btn-schedule-recap-${match.id}`}
                      disabled
                      className="w-full bg-slate-100 text-slate-400 font-sans font-bold text-xs uppercase px-5 py-2.5 border border-slate-200 cursor-not-allowed"
                    >
                      ✓ Match Ended
                    </button>
                  ) : (
                    <button
                      id={`btn-schedule-book-${match.id}`}
                      onClick={() => onBookTickets(match.id)}
                      className="w-full bg-csk-blue hover:bg-csk-darkblue text-white font-headline text-sm uppercase px-5 py-2.5 border-2 border-white block-shadow-yellow block-shadow-hover transition-all flex items-center justify-center gap-1"
                    >
                      <Ticket className="w-4 h-4" /> Book Tickets
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
