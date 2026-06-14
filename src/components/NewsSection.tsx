import React, { useState } from 'react';
import { NEWS_ARTICLES } from '../data';
import { NewsArticle } from '../types';
import { PlayCircle, Clock, Heart, Send, Sparkles, Share2, CornerDownRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NewsSectionProps {
  onArticleRead?: (article: NewsArticle) => void;
}

export default function NewsSection({ onArticleRead }: NewsSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  
  // Likes state tracked locally per article ID
  const [likes, setLikes] = useState<{ [key: string]: number }>({
    'news-1': 148,
    'news-2': 321,
    'news-3': 512
  });
  
  const [hasLiked, setHasLiked] = useState<{ [key: string]: boolean }>({});
  
  // Custom fan comments added to selected article
  const [tempComments, setTempComments] = useState<{ [key: string]: string[] }>({
    'news-1': [
      "What a bowling display by the squad today! Absolutely phenomenal!",
      "I screamed so loud when we hit the final winning boundary! Golden moment!"
    ],
    'news-2': [
      "Dhoni is indeed the mastermind of game reading. Masterclass!",
      "Fascinating depth strategies. Love this modern analysis."
    ],
    'news-3': [
      "I was at the airport! The crowd energy was pure madness! CSK CSK!",
      "Whistling loudly from Pune! Always Chennai Super Kings!"
    ]
  });

  const [newCommentText, setNewCommentText] = useState("");
  const [shareFeedback, setShareFeedback] = useState("");

  const handleLike = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (hasLiked[id]) {
      setLikes(prev => ({ ...prev, [id]: prev[id] - 1 }));
      setHasLiked(prev => ({ ...prev, [id]: false }));
    } else {
      setLikes(prev => ({ ...prev, [id]: prev[id] + 1 }));
      setHasLiked(prev => ({ ...prev, [id]: true }));
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim() || !selectedArticle) return;
    
    const articleId = selectedArticle.id;
    setTempComments(prev => ({
      ...prev,
      [articleId]: [...(prev[articleId] || []), newCommentText.trim()]
    }));
    setNewCommentText("");
  };

  const handleShare = (article: NewsArticle, e: React.MouseEvent) => {
    e.stopPropagation();
    const mockUrl = `${window.location.origin}/news/${article.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(mockUrl);
      setShareFeedback("Copied article link to clipboard!");
    } else {
      setShareFeedback(`Link: /news/${article.id}`);
    }
    setTimeout(() => setShareFeedback(""), 3000);
  };

  return (
    <section className="py-8 bg-csk-darkbg/30">
      <div className="px-4 mb-6 flex justify-between items-end">
        <h3 className="font-headline text-3xl text-csk-blue uppercase">
          Latest News
        </h3>
        <span className="text-xs font-bold text-csk-blue uppercase tracking-wider bg-csk-yellow/40 px-2.5 py-1 rounded">
          Yellow Army Updates
        </span>
      </div>

      <div className="flex overflow-x-auto gap-6 px-4 no-scrollbar pb-6">
        {NEWS_ARTICLES.map((article) => {
          const isVideo = article.id === 'news-2';
          
          return (
            <div
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              className="min-w-[305px] max-w-[340px] bg-white border-2 border-csk-blue relative group flex-shrink-0 block-shadow cursor-pointer hover:-translate-y-1 transition-all"
            >
              <div className="h-48 overflow-hidden relative border-b-2 border-csk-blue bg-neutral-900">
                <img
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110 group-hover:opacity-90"
                  src={article.image}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                />
                
                {/* Category Badge overlay */}
                <div className="absolute top-4 left-4">
                  <span className="bg-csk-blue text-white px-2 py-1 text-[11px] font-bold tracking-widest uppercase border border-white">
                    {article.category}
                  </span>
                </div>

                {/* If video, display play button icon */}
                {isVideo && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors">
                    <PlayCircle className="w-16 h-16 text-white drop-shadow-lg scale-95 group-hover:scale-105 transition-transform" />
                  </div>
                )}
              </div>

              <div className="p-4 relative">
                <div className="flex items-center gap-1 text-[11px] text-csk-gray-text font-bold mb-1.5 uppercase">
                  <Clock className="w-3.5 h-3.5 text-csk-blue" />
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                <h4 className="font-headline text-[21px] leading-6 text-csk-blue mb-2 line-clamp-2 uppercase">
                  {article.title}
                </h4>
                
                <p className="text-csk-gray-text text-sm line-clamp-2 leading-relaxed">
                  {article.summary}
                </p>

                {/* Card action triggers */}
                <div className="flex justify-between items-center border-t border-dashed border-csk-lightblue/60 mt-4 pt-3 text-xs">
                  <button
                    id={`btn-news-like-${article.id}`}
                    onClick={(e) => handleLike(article.id, e)}
                    className="flex items-center gap-1 text-csk-blue font-bold px-2 py-1 hover:bg-csk-yellow/20 rounded transition-colors"
                  >
                    <Heart className={`w-3.5 h-3.5 ${hasLiked[article.id] ? 'fill-red-500 text-red-500' : 'text-csk-blue'}`} />
                    <span>{likes[article.id]} Likes</span>
                  </button>

                  <span className="text-csk-blue hover:underline font-bold uppercase tracking-wider text-[11px] flex items-center gap-0.5">
                    Read Story →
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reader Modal Overlay */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white border-4 border-csk-blue max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-sm block-shadow-yellow"
            >
              <div className="sticky top-0 bg-white border-b-2 border-csk-blue p-4 flex justify-between items-center z-20">
                <span className="bg-csk-blue text-white px-2.5 py-1 text-xs font-bold tracking-widest uppercase">
                  {selectedArticle.category}
                </span>
                <button
                  id="btn-close-news-reader"
                  onClick={() => setSelectedArticle(null)}
                  className="bg-csk-yellow hover:bg-csk-darkyellow text-csk-blue border-2 border-csk-blue p-1 rounded-sm block-shadow-hover transition-colors"
                >
                  <X className="w-5 h-5 font-bold" />
                </button>
              </div>

              {/* Cover Image */}
              <div className="relative h-64 md:h-80 w-full overflow-hidden bg-neutral-950">
                <img
                  className="w-full h-full object-cover"
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-2 text-xs text-csk-yellow font-bold uppercase mb-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{selectedArticle.date}</span>
                    <span>•</span>
                    <span>{selectedArticle.readTime}</span>
                  </div>
                  <h3 className="font-headline text-2xl sm:text-3xl text-white uppercase italic leading-none text-shadow-md">
                    {selectedArticle.title}
                  </h3>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-6">
                <div className="text-csk-charcoal text-base leading-relaxed font-sans space-y-4 whitespace-pre-line border-b-2 border-dashed border-csk-lightblue/60 pb-6">
                  {selectedArticle.content}
                </div>

                {/* Actions Row */}
                <div className="flex flex-wrap gap-4 items-center justify-between py-4">
                  <div className="flex items-center gap-2">
                    <button
                      id="btn-modal-like"
                      onClick={() => handleLike(selectedArticle.id)}
                      className="flex items-center gap-1.5 bg-csk-yellow/10 border border-csk-blue text-csk-blue font-bold px-3 py-1.5 rounded hover:bg-csk-yellow/30 transition-colors"
                    >
                      <Heart className={`w-4 h-4 ${hasLiked[selectedArticle.id] ? 'fill-red-500 text-red-500' : ''}`} />
                      <span>{likes[selectedArticle.id]} Fans Approved</span>
                    </button>

                    <button
                      id="btn-modal-share"
                      onClick={(e) => handleShare(selectedArticle, e)}
                      className="flex items-center gap-1 text-csk-gray-text border border-csk-darkbg px-3 py-1.5 rounded hover:bg-csk-darkbg/40 transition-colors text-xs font-bold"
                    >
                      <Share2 className="w-4 h-4 text-csk-blue" />
                      <span>Share</span>
                    </button>
                  </div>

                  {shareFeedback && (
                    <span className="text-xs font-bold text-csk-blue animate-pulse">
                      {shareFeedback}
                    </span>
                  )}
                </div>

                {/* Fan Comments Block */}
                <div className="bg-csk-bg border border-csk-blue p-4 rounded-sm mt-4">
                  <h4 className="font-headline text-lg text-csk-blue mb-3 uppercase flex items-center gap-1">
                    <Sparkles className="w-4 h-4" /> Fan Commentary ({tempComments[selectedArticle.id]?.length || 0})
                  </h4>

                  <div className="space-y-3 mb-4">
                    {tempComments[selectedArticle.id]?.map((comment, index) => (
                      <div key={index} className="bg-white p-2.5 rounded border border-csk-lightblue/60 text-sm flex gap-2">
                        <CornerDownRight className="w-4 h-4 text-csk-blue shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-csk-blue text-xs block">SuperFan #{index + 120}</span>
                          <span className="text-csk-charcoal">{comment}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add commentary form */}
                  <form onSubmit={handleAddComment} className="flex gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Add your whistle comment here..."
                      value={newCommentText}
                      onChange={(e) => setNewCommentText(e.target.value)}
                      className="flex-1 border-2 border-csk-blue px-3 py-1.5 rounded text-sm focus:outline-none focus:border-csk-yellow font-sans bg-white"
                    />
                    <button
                      id="btn-submit-comment"
                      type="submit"
                      className="bg-csk-blue hover:bg-csk-darkblue text-white font-headline text-sm uppercase px-4 py-1.5 border-2 border-white block-shadow-yellow block-shadow-hover transition-all flex items-center gap-1"
                    >
                      <Send className="w-3.5 h-3.5" /> Speak
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
