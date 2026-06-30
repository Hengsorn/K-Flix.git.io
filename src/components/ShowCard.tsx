import { Play, Plus, Check, Info, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Show } from '../types';

interface ShowCardProps {
  key?: string | number;
  show: Show;
  onCardClick: (show: Show) => void;
  onPlayClick: (show: Show) => void;
  onToggleWatchlist: (show: Show) => void;
  isInWatchlist: boolean;
}

export default function ShowCard({
  show,
  onCardClick,
  onPlayClick,
  onToggleWatchlist,
  isInWatchlist
}: ShowCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      className="group relative flex flex-col cursor-pointer select-none"
    >
      {/* Poster Image Container */}
      <div
        onClick={() => onCardClick(show)}
        className="relative aspect-[2/3] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 group-hover:border-[#E50914]/40 shadow-md group-hover:shadow-[0_8px_30px_rgb(229,9,20,0.15)] transition-all duration-300"
      >
        <img
          src={show.posterUrl}
          alt={show.title}
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500 ease-out"
        />

        {/* Top-right rating overlay on mobile/preview */}
        <div className="absolute top-2.5 right-2.5 flex items-center space-x-1 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/10 z-10 md:hidden">
          <Star size={11} className="text-yellow-400 fill-current" />
          <span className="text-[10px] font-bold text-white">{show.rating}</span>
        </div>

        {/* Original Korean Title Overlay (Matching the poster text in the screenshot) */}
        {show.koreanTitle && (
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-[85%] bg-black/45 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-white/5 flex items-center justify-center pointer-events-none transition-all duration-300 group-hover:opacity-0">
            <span className="text-white text-xs md:text-sm font-extrabold tracking-widest font-mono text-center truncate drop-shadow">
              {show.koreanTitle}
            </span>
          </div>
        )}

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          
          {/* Quick Stats */}
          <div className="mb-2 text-center">
            {show.koreanTitle && (
              <p className="text-xs text-red-500 font-extrabold tracking-wider mb-1 font-mono">{show.koreanTitle}</p>
            )}
            <p className="text-[10px] uppercase font-bold text-gray-300 tracking-widest">
              {show.type === 'drama' ? `${show.seasonCount || 1} Season` : show.duration || 'Movie'}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center space-x-2.5">
            {/* Play Button */}
            <button
              id={`play-btn-${show.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onPlayClick(show);
              }}
              className="w-9 h-9 bg-[#E50914] hover:bg-[#b8070f] text-white rounded-full flex items-center justify-center shadow transition-all duration-200 hover:scale-110 active:scale-90"
              title="Watch Trailer"
            >
              <Play size={15} className="fill-current ml-0.5" />
            </button>

            {/* Watchlist Toggle */}
            <button
              id={`watchlist-btn-${show.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleWatchlist(show);
              }}
              className={`w-9 h-9 border rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-90 ${
                isInWatchlist
                  ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400'
                  : 'bg-black/50 border-white/20 text-white hover:border-[#E50914] hover:text-[#E50914]'
              }`}
              title={isInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              {isInWatchlist ? <Check size={14} /> : <Plus size={14} />}
            </button>

            {/* Info Modal Button */}
            <button
              id={`info-btn-${show.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onCardClick(show);
              }}
              className="w-9 h-9 bg-white/15 border border-white/15 text-white rounded-full flex items-center justify-center hover:bg-white/25 transition-all duration-200 hover:scale-110 active:scale-90"
              title="Details & Info"
            >
              <Info size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Info Underneath Poster */}
      <div onClick={() => onCardClick(show)} className="mt-3 flex flex-col space-y-1">
        <h3 className="text-sm md:text-base font-extrabold text-white tracking-wide group-hover:text-[#E50914] transition-colors duration-200 truncate">
          {show.title}
        </h3>
        
        <div className="flex items-center text-xs text-gray-400 font-medium">
          <span>{show.year}</span>
          <span className="mx-2 text-gray-600">•</span>
          <div className="flex items-center space-x-1 text-red-500 font-bold">
            <Star size={11} className="fill-current text-red-500" />
            <span>{show.rating}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
