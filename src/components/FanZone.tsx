import React, { useState, useEffect } from 'react';
import { FanMessage } from '../types';
import { Flame, MessageSquare, Heart, Sparkles, Send, Volume2, Sparkle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FanZoneProps {
  onWhistle: () => void;
}

export default function FanZone({ onWhistle }: FanZoneProps) {
  const [messages, setMessages] = useState<FanMessage[]>([]);
  const [fanName, setFanName] = useState('');
  const [fanMessage, setFanMessage] = useState('');
  const [hasWhistled, setHasWhistled] = useState(true);

  // Chant Generator state
  const [chantPlayer, setChantPlayer] = useState('');
  const [chantVibe, setChantVibe] = useState('');
  const [generatedChant, setGeneratedChant] = useState('');
  const [isGeneratingChant, setIsGeneratingChant] = useState(false);
  const [chantError, setChantError] = useState('');

  // Load fan posts from live backend on mount
  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/fan-posts');
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (e) {
      console.warn("Could not connect to fan-posts backend, using cached state.", e);
    }
  };

  useEffect(() => {
    fetchPosts();
    // Poll every 10 seconds for real-time live community posts
    const interval = setInterval(fetchPosts, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fanName.trim() || !fanMessage.trim()) return;

    if (hasWhistled) {
      onWhistle();
    }

    try {
      const res = await fetch('/api/fan-posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fanName.trim(),
          message: fanMessage.trim(),
          hasWhistle: hasWhistled
        })
      });

      if (res.ok) {
        const newMsg = await res.json();
        setMessages(prev => [newMsg, ...prev]);
        setFanName('');
        setFanMessage('');
        setHasWhistled(true);
      }
    } catch (err) {
      console.error("Submission failed", err);
    }
  };

  const handleLike = async (id: string) => {
    try {
      const res = await fetch(`/api/fan-posts/${id}/like`, {
        method: 'POST'
      });
      if (res.ok) {
        const updated = await res.json();
        setMessages(prev => prev.map(msg => msg.id === id ? updated : msg));
      }
    } catch (err) {
      console.error("Failed to like post", err);
    }
  };

  // Generate Custom Chant via server-side Gemini API
  const handleGenerateChant = async () => {
    setChantError('');
    setIsGeneratingChant(true);
    setGeneratedChant('');

    try {
      const res = await fetch('/api/generate-chant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          player: chantPlayer.trim(),
          keyTopic: chantVibe.trim()
        })
      });

      const data = await res.json();
      if (res.ok) {
        setGeneratedChant(data.chant);
        // Automatically append or suggest to fill the support message
        onWhistle();
      } else {
        setChantError(data.error || "Failed to generate chant.");
      }
    } catch (err) {
      setChantError("Service is temporarily unreachable. Confirm your internet connection.");
    } finally {
      setIsGeneratingChant(false);
    }
  };

  const useChantInPost = () => {
    if (!generatedChant) return;
    setFanMessage(prev => {
      const prefix = prev ? prev + '\n\n' : '';
      return prefix + generatedChant;
    });
    setGeneratedChant('');
  };

  return (
    <section className="px-4 py-8 bg-csk-darkbg/10 relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute -right-20 -bottom-20 w-64 h-64 opacity-5 pointer-events-none select-none">
        <Volume2 className="text-[200px] text-csk-blue" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto border-4 border-csk-blue p-6 bg-white block-shadow">
        <div className="text-center mb-8">
          <h3 className="font-display text-4xl sm:text-5xl text-csk-blue uppercase italic leading-none mb-2">
            WHISTLE PODU ARMY
          </h3>
          <p className="text-sm text-csk-gray-text max-w-lg mx-auto font-sans leading-relaxed">
            Be part of the most passionate cricket community in the world. Drop your greetings, show match support, and roar with the Kings!
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Submit Message form Column */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-csk-bg p-4 border-2 border-csk-blue rounded-sm">
              <h4 className="font-headline text-lg text-csk-blue mb-3 uppercase flex items-center gap-1.5">
                <MessageSquare className="w-4.5 h-4.5 text-csk-blue" />
                Write Support post
              </h4>

              <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                <div>
                  <label className="block text-xs font-bold text-csk-blue uppercase mb-1">Fan Nickname</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. DhoniFan7"
                    value={fanName}
                    onChange={(e) => setFanName(e.target.value)}
                    className="w-full border-2 border-csk-blue px-3 py-1.5 text-sm rounded bg-white focus:outline-none focus:border-csk-yellow"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-csk-blue uppercase mb-1">Support Banner Message</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="e.g. Bleeding yellow all the way! Let's hit another massive total tonight! Whistle podu 🦁💛"
                    value={fanMessage}
                    onChange={(e) => setFanMessage(e.target.value)}
                    className="w-full border-2 border-csk-blue px-3 py-1.5 text-sm rounded bg-white focus:outline-none focus:border-csk-yellow resize-none"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="chk-whistled"
                    checked={hasWhistled}
                    onChange={(e) => setHasWhistled(e.target.checked)}
                    className="rounded border-csk-blue text-csk-blue focus:ring-csk-yellow"
                  />
                  <label htmlFor="chk-whistled" className="text-xs font-bold text-csk-blue uppercase select-none cursor-pointer">
                    Activate Whistle Cheer? 🔊
                  </label>
                </div>

                <button
                  id="btn-submit-support"
                  type="submit"
                  className="w-full bg-csk-blue hover:bg-csk-darkblue text-white font-headline text-lg uppercase py-3 border border-white block-shadow-yellow block-shadow-hover transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-csk-yellow" /> Let's Roar Now!
                </button>
              </form>
            </div>

            {/* AI Stadium Chant Generator */}
            <div className="bg-gradient-to-br from-csk-yellow/10 to-transparent p-4 border-2 border-dashed border-csk-yellow rounded">
              <h4 className="font-headline text-md text-csk-blue mb-1 uppercase flex items-center gap-1.5">
                <Sparkle className="w-4 h-4 text-csk-yellow fill-csk-yellow animate-spin" />
                AI Crowd Chant Generator
              </h4>
              <p className="text-[11px] text-csk-gray-text font-sans mb-3 leading-tight">
                Leverage Gemini AI to generate custom stadium cheer chants for your favorites.
              </p>

              <div className="space-y-3 font-sans">
                <div>
                  <label className="block text-[10px] font-bold text-csk-blue uppercase mb-0.5">Favorite Player / Captain</label>
                  <input
                    type="text"
                    placeholder="e.g. MS Dhoni"
                    value={chantPlayer}
                    onChange={(e) => setChantPlayer(e.target.value)}
                    className="w-full border border-csk-blue/40 px-2.5 py-1 text-xs rounded bg-white focus:outline-none focus:border-csk-blue"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-csk-blue uppercase mb-0.5">Stadium Theme / Vibe</label>
                  <input
                    type="text"
                    placeholder="e.g. Unbeatable Helicopter Shot"
                    value={chantVibe}
                    onChange={(e) => setChantVibe(e.target.value)}
                    className="w-full border border-csk-blue/40 px-2.5 py-1 text-xs rounded bg-white focus:outline-none focus:border-csk-blue"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleGenerateChant}
                  disabled={isGeneratingChant}
                  className="w-full bg-csk-yellow hover:bg-[#e6b800] text-csk-blue font-headline text-xs py-2 px-3 border border-csk-blue block-shadow block-shadow-hover transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {isGeneratingChant ? "Crafting Rhymes..." : "Generate AI Cheer Chant"}
                </button>

                {chantError && (
                  <p className="text-[10px] text-red-600 bg-red-50 border border-red-100 p-2 rounded mt-2">
                    {chantError}
                  </p>
                )}

                {generatedChant && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white border border-csk-blue p-2.5 rounded shadow-inner mt-2.5 text-center relative"
                  >
                    <p className="font-headline text-xs text-csk-blue uppercase tracking-wide mb-1 border-b pb-1">CSK Stadium Chant</p>
                    <p className="text-xs text-csk-charcoal italic whitespace-pre-line leading-relaxed font-serif p-1">
                      {generatedChant}
                    </p>
                    <button
                      type="button"
                      onClick={useChantInPost}
                      className="mt-2 text-[10px] bg-csk-blue text-white px-2 py-1 font-bold uppercase rounded hover:bg-csk-darkblue"
                    >
                      Use in my support post
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Messages Feed Feed Stream Column */}
          <div className="md:col-span-3 space-y-4 max-h-[640px] overflow-y-auto no-scrollbar pr-1 border-l border-dashed border-csk-lightblue/60 pl-2">
            <h4 className="font-headline text-lg text-csk-blue uppercase mb-3 flex items-center gap-1.5">
              <Flame className="w-4.5 h-4.5 text-csk-yellow fill-csk-yellow animate-pulse" />
              Live Fan Feed
            </h4>

            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="bg-white p-3.5 border border-csk-blue/60 rounded relative hover:border-csk-blue transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-bold text-csk-blue text-xs uppercase block">
                        {msg.name}
                      </span>
                      <span className="text-[10px] text-csk-gray-text font-serif leading-none">
                        {msg.timestamp}
                      </span>
                    </div>

                    {msg.hasWhistle && (
                      <span className="bg-csk-yellow/30 text-csk-blue border border-csk-yellow text-[9px] font-bold px-2 py-0.5 rounded-full uppercase flex items-center gap-0.5 scale-90">
                        <Sparkles className="w-2.5 h-2.5 text-csk-blue" /> Whistles blown!
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-csk-charcoal font-sans mt-2 leading-relaxed whitespace-pre-line">
                    {msg.message}
                  </p>

                  <div className="flex justify-end mt-3">
                    <button
                      id={`btn-like-post-${msg.id}`}
                      onClick={() => handleLike(msg.id)}
                      className="flex items-center gap-1 text-[11px] font-bold text-red-600 bg-red-50 hover:bg-red-100 px-2 py-1 border border-red-100 rounded transition-colors"
                    >
                      <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                      <span>{msg.likes} Roars</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
