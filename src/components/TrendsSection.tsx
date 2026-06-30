import { useState } from 'react';
import { Flame, Star, Plus, ChevronRight, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Show, GenreType } from '../types';
import ShowCard from './ShowCard';

interface TrendsSectionProps {
  shows: Show[];
  onCardClick: (show: Show) => void;
  onPlayClick: (show: Show) => void;
  onToggleWatchlist: (show: Show) => void;
  watchlist: string[];
}

export default function TrendsSection({
  shows,
  onCardClick,
  onPlayClick,
  onToggleWatchlist,
  watchlist
}: TrendsSectionProps) {
  const [activeTab, setActiveTab] = useState<'popular' | 'premium' | 'recent'>('popular');
  const [selectedGenre, setSelectedGenre] = useState<GenreType | 'All'>('All');

  // Filter shows to match Drama & appropriate categories
  const dramasOnly = shows.filter((show) => show.type === 'drama');

  // Apply tab filter/sort
  let processedDramas = [...dramasOnly];
  if (activeTab === 'popular') {
    // Sort by rating desc
    processedDramas.sort((a, b) => b.rating - a.rating);
  } else if (activeTab === 'premium') {
    // Filter/highlight highest rated (> 8.0)
    processedDramas = processedDramas.filter((show) => show.rating >= 8.0);
  } else if (activeTab === 'recent') {
    // Sort by year desc
    processedDramas.sort((a, b) => b.year - a.year);
  }

  // Apply genre filter
  if (selectedGenre !== 'All') {
    processedDramas = processedDramas.filter((show) =>
      show.genres.includes(selectedGenre)
    );
  }

  const genres: (GenreType | 'All')[] = [
    'All',
    'Action',
    'Adventure',
    'Biography',
    'Crime',
    'Comedy',
    'Documentary',
    'Drama'
  ];

  return (
    <section id="trends-section" className="relative max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-8 select-none">
      
      {/* Header Row: Trends Now + Sub-Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
        
        {/* Title */}
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-red-600/10 rounded-lg border border-red-600/20 text-[#E50914]">
            <TrendingUp size={20} />
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl md:text-2xl font-black text-white tracking-wide uppercase">
              Trends Now
            </h2>
            <div className="w-8 h-1 bg-[#E50914] rounded-full mt-1" />
          </div>
        </div>

        {/* Sorting Sub-Tabs */}
        <div className="flex items-center space-x-2 bg-zinc-900/50 p-1 rounded-full border border-white/5 overflow-x-auto scrollbar-none">
          {/* Popular Tab */}
          <button
            id="tab-popular"
            onClick={() => setActiveTab('popular')}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-300 ${
              activeTab === 'popular'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Flame size={12} className={activeTab === 'popular' ? 'animate-pulse' : ''} />
            <span>POPULAR</span>
          </button>

          {/* Premium Tab */}
          <button
            id="tab-premium"
            onClick={() => setActiveTab('premium')}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-300 ${
              activeTab === 'premium'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Star size={12} />
            <span>PREMIUM</span>
          </button>

          {/* Recently Added Tab */}
          <button
            id="tab-recent"
            onClick={() => setActiveTab('recent')}
            className={`flex items-center space-x-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-300 ${
              activeTab === 'recent'
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Plus size={12} />
            <span>RECENTLY ADDED</span>
          </button>
        </div>
      </div>

      {/* Category Row */}
      <div className="flex items-center justify-between w-full gap-2 relative">
        <div className="flex items-center space-x-2.5 overflow-x-auto scrollbar-none py-2 pr-12 w-full">
          {genres.map((genre) => (
            <button
              id={`genre-${genre.toLowerCase()}`}
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-bold tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer hover:scale-105 active:scale-95 ${
                selectedGenre === genre
                  ? 'bg-[#E50914] text-white shadow-md shadow-[#E50914]/20 border border-transparent'
                  : 'bg-black border border-white/10 text-white hover:bg-zinc-900 hover:border-white/30'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
        
        {/* Right Scroller Indicator */}
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gradient-to-l from-black via-black/80 to-transparent pl-8 pr-1 py-3 flex items-center justify-end pointer-events-none">
          <div className="w-8 h-8 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-white/50">
            <ChevronRight size={16} />
          </div>
        </div>
      </div>

      {/* Grid Content */}
      <motion.div
        layout
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8"
      >
        <AnimatePresence mode="popLayout">
          {processedDramas.length > 0 ? (
            processedDramas.map((show) => (
              <ShowCard
                key={show.id}
                show={show}
                onCardClick={onCardClick}
                onPlayClick={onPlayClick}
                onToggleWatchlist={onToggleWatchlist}
                isInWatchlist={watchlist.includes(show.id)}
              />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="col-span-full py-16 text-center space-y-2"
            >
              <p className="text-gray-400 font-medium">No dramas found matching the criteria.</p>
              <button
                onClick={() => {
                  setSelectedGenre('All');
                  setActiveTab('popular');
                }}
                className="text-xs font-bold text-[#E50914] hover:underline uppercase tracking-widest"
              >
                Reset filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
