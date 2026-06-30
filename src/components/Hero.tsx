import { Play, Plus, Check, Star, Info, Calendar, Tv } from 'lucide-react';
import { motion } from 'motion/react';
import { Show } from '../types';

interface HeroProps {
  featuredShow: Show;
  onPlayClick: (show: Show) => void;
  onDetailClick: (show: Show) => void;
  isInWatchlist: boolean;
  onToggleWatchlist: (show: Show) => void;
}

export default function Hero({
  featuredShow,
  onPlayClick,
  onDetailClick,
  isInWatchlist,
  onToggleWatchlist
}: HeroProps) {
  return (
    <div id="hero-section" className="relative h-[95vh] md:h-[105vh] w-full overflow-hidden bg-black select-none">
      {/* Immersive backdrop with custom dark gradients */}
      <div className="absolute inset-0">
        <img
          src={featuredShow.backdropUrl}
          alt={featuredShow.title}
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.75] contrast-[1.1]"
        />
        {/* Gradients to fade to black */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
      </div>

      {/* Content wrapper */}
      <div className="absolute inset-0 flex items-end pb-24 md:pb-36 px-4 md:px-16 lg:px-24">
        <div className="max-w-3xl space-y-4 md:space-y-6 z-10">
          
          {/* Season Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center space-x-2"
          >
            <span className="text-[11px] md:text-xs font-bold tracking-[0.25em] text-white/80 bg-red-600/30 border border-red-600/40 px-2.5 py-1 rounded">
              SEASON 1 • 16 EPISODE
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, type: 'spring', damping: 20 }}
            className="text-5xl md:text-8xl font-black tracking-tight text-white leading-none font-sans drop-shadow-2xl"
          >
            {featuredShow.title}
          </motion.h1>

          {/* Metadata Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-3 md:gap-5 text-sm font-medium text-gray-300"
          >
            {/* Rating */}
            <div className="flex items-center space-x-1.5 text-yellow-400 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full border border-yellow-400/20">
              <Star size={14} className="fill-current" />
              <span className="font-bold text-white text-xs">{featuredShow.rating}</span>
            </div>

            {/* Year */}
            <span className="bg-white/10 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/5 text-xs text-white">
              {featuredShow.year}
            </span>

            {/* Features/Badges */}
            {featuredShow.features?.map((feature, idx) => (
              <span
                key={idx}
                className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-white/80"
              >
                {feature}
              </span>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-sm md:text-base text-gray-300 leading-relaxed max-w-2xl font-light text-shadow-sm"
          >
            {featuredShow.description}
          </motion.p>

          {/* Interactive Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            {/* Watch Button */}
            <button
              id="watch-hero-btn"
              onClick={() => onPlayClick(featuredShow)}
              className="flex items-center space-x-2 bg-[#E50914] hover:bg-[#b8070f] text-white font-bold text-sm md:text-base px-6 md:px-8 py-3 rounded-full transition-all duration-300 shadow-lg shadow-red-600/30 hover:scale-105 active:scale-95"
            >
              <Play size={18} className="fill-current" />
              <span>WATCH</span>
            </button>

            {/* Add List Button */}
            <button
              id="add-watchlist-hero-btn"
              onClick={() => onToggleWatchlist(featuredShow)}
              className={`flex items-center space-x-2 border transition-all duration-300 text-sm md:text-base px-6 md:px-8 py-3 rounded-full font-bold hover:scale-105 active:scale-95 ${
                isInWatchlist
                  ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400 hover:bg-emerald-600/30'
                  : 'bg-black/40 hover:bg-black/60 border-[#E50914]/40 text-[#E50914] hover:border-[#E50914]'
              }`}
            >
              {isInWatchlist ? <Check size={18} /> : <Plus size={18} />}
              <span>{isInWatchlist ? 'WATCHLISTED' : 'ADD LIST'}</span>
            </button>

            {/* More Info Button */}
            <button
              id="info-hero-btn"
              onClick={() => onDetailClick(featuredShow)}
              className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all duration-300 text-sm md:text-base px-5 py-3 rounded-full font-bold"
            >
              <Info size={18} />
              <span>INFO</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Decorative gradient overlay at bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-transparent pointer-events-none" />

      {/* Carousel Dots indicator matching screenshot */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-2 z-10">
        <span className="w-1.5 h-1.5 rounded-full bg-white/40"></span>
        <span className="w-8 h-1 rounded-full bg-[#E50914]"></span>
        <span className="w-1.5 h-1.5 rounded-full bg-white/40"></span>
      </div>
    </div>
  );
}
