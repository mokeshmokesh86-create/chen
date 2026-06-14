import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MatchCenter from './components/MatchCenter';
import NewsSection from './components/NewsSection';
import ScheduleSection from './components/ScheduleSection';
import TicketsSection from './components/TicketsSection';
import StoreSection from './components/StoreSection';
import FanZone from './components/FanZone';
import Footer from './components/Footer';
import BottomNavBar, { TabId } from './components/BottomNavBar';
import { CartItem } from './types';
import { playWhistleSound } from './utils';
import { Volume2, Trophy, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Navigation Routing State
  const [activeTab, setActiveTab] = useState<TabId>('news');
  const [selectedTicketMatchId, setSelectedTicketMatchId] = useState<string>('match-45');

  // Shared state: Shopping Cart and Fixture Favorites (saved in localStorage)
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Whistle Podu active visual popover state
  const [isWhistlingAnimation, setIsWhistlingAnimation] = useState(false);
  const [whistlePhrase, setWhistlePhrase] = useState('WHISTLE PODU!! 🦁🎺');

  // Initialize favorites from localStorage on client side
  useEffect(() => {
    const savedFavs = localStorage.getItem('csk-favorites-list');
    if (savedFavs) {
      try {
        setFavorites(JSON.parse(savedFavs));
      } catch (e) {
        setFavorites(['match-42']);
      }
    } else {
      setFavorites(['match-42']);
    }
  }, []);

  const handleToggleFavorite = (matchId: string) => {
    setFavorites(prev => {
      const updated = prev.includes(matchId)
        ? prev.filter(id => id !== matchId)
        : [...prev, matchId];
      localStorage.setItem('csk-favorites-list', JSON.stringify(updated));
      return updated;
    });
  };

  // Blow Whistle effect
  const handleWhistleBlow = () => {
    // 1. Play real dynamic Web Audio Synthesizer sound!
    playWhistleSound();

    // 2. Select a fun fan phrase
    const phrases = [
      'WHISTLE PODU!!! 🦁🎺',
      'YELLOVE IS IN THE AIR! 💛',
      'STADIUM FORTRESS ROARING! 🔥',
      'CHEVRON STRIKES GOLD! ⭐⭐⭐⭐⭐',
      'CHENNAI SUPER KINGS ROAR! 📣🦁',
      'ANUBHAVAM, VEERAM, MAANAM! 🏆'
    ];
    const randPhrase = phrases[Math.floor(Math.random() * phrases.length)];
    setWhistlePhrase(randPhrase);

    // 3. Show full screen active visual particle popover
    setIsWhistlingAnimation(true);
    setTimeout(() => {
      setIsWhistlingAnimation(false);
    }, 1500);
  };

  const handleTransitionToBook = (matchId: string) => {
    setSelectedTicketMatchId(matchId);
    setActiveTab('tickets');
  };

  const totalCartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div className="bg-csk-bg text-csk-charcoal min-h-screen font-sans flex flex-col justify-between pb-24 selection:bg-csk-blue selection:text-white">
      {/* Whistle Podu Global Floating Particle / Animated Flash Overlays */}
      <AnimatePresence>
        {isWhistlingAnimation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] pointer-events-none flex flex-col items-center justify-center bg-csk-yellow/40 backdrop-blur-[2px]"
          >
            {/* Spinning lion text backdrop */}
            <motion.div
              initial={{ scale: 0.4, rotate: -25 }}
              animate={{ scale: [1, 1.2, 1], rotate: 4 }}
              exit={{ scale: 0.5, rotate: -20 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="bg-csk-blue text-white font-headline text-3xl sm:text-5xl md:text-6xl uppercase tracking-tighter px-8 py-5 border-4 border-csk-yellow shadow-2xl rounded text-center block-shadow-white relative"
            >
              <div className="absolute -top-6 -left-6 bg-csk-yellow text-csk-blue p-2 border-2 border-csk-blue rounded-full">
                <Volume2 className="w-8 h-8 animate-bounce" />
              </div>
              <p className="leading-tight">{whistlePhrase ?? 'WHISTLE PODU!!!'}</p>
              <span className="text-xs uppercase font-sans font-bold tracking-widest text-csk-yellow block mt-2">
                Stadium Cheer Wave Activated!
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent App Header */}
      <Header onWhistleBlow={handleWhistleBlow} />

      {/* Main Container */}
      <main className="mt-[68px] flex-1 max-w-container-max mx-auto w-full">
        {activeTab === 'news' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Hero Main Block */}
            <Hero
              onBuyTickets={() => setActiveTab('tickets')}
              onWhistleBlow={handleWhistleBlow}
            />

            {/* Match Center Live update scorecard tracker */}
            <MatchCenter
              onBuyTickets={() => setActiveTab('tickets')}
              onWhistle={handleWhistleBlow}
            />

            {/* News Section */}
            <NewsSection />

            {/* Interactive Fan Zone community forum block */}
            <FanZone onWhistle={handleWhistleBlow} />
          </motion.div>
        )}

        {/* Schedule Fixture Screen Router */}
        {activeTab === 'schedule' && (
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ScheduleSection
              onBookTickets={handleTransitionToBook}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          </motion.div>
        )}

        {/* Tickets Stand Admission Seat Selection Router */}
        {activeTab === 'tickets' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
          >
            <TicketsSection
              initialMatchId={selectedTicketMatchId}
              onWhistle={handleWhistleBlow}
            />
          </motion.div>
        )}

        {/* Fan Store Merchandise Router */}
        {activeTab === 'store' && (
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
          >
            <StoreSection
              onWhistle={handleWhistleBlow}
              cart={cart}
              setCart={setCart}
            />
          </motion.div>
        )}
      </main>

      {/* Persistent global brand footer */}
      <Footer />

      {/* Persistent Premium Sports Broadcast Bottom Navigation Rail */}
      <BottomNavBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
      />
    </div>
  );
}
