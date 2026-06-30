import { useState, useEffect } from 'react';
import { X, Play, Plus, Check, Star, Volume2, VolumeX, Maximize2, Pause, RotateCcw, Clock, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Show } from '../types';

interface ShowDetailModalProps {
  show: Show | null;
  isOpen: boolean;
  onClose: () => void;
  onToggleWatchlist: (show: Show) => void;
  isInWatchlist: boolean;
}

export default function ShowDetailModal({
  show,
  isOpen,
  onClose,
  onToggleWatchlist,
  isInWatchlist
}: ShowDetailModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const [showFullscreenNotice, setShowFullscreenNotice] = useState(false);

  // Reset video state when modal opens/closes or show changes
  useEffect(() => {
    setIsPlaying(false);
    setVideoProgress(0);
    setShowFullscreenNotice(false);
  }, [show]);

  // Video progress simulator
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setVideoProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  if (!show) return null;

  // Format video time remaining
  const totalSeconds = show.type === 'drama' ? 45 : 112; // simulated trailer duration
  const elapsedSeconds = Math.round((videoProgress / 100) * totalSeconds);
  const remSeconds = totalSeconds - elapsedSeconds;
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto select-none">
          
          {/* Black blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="relative bg-zinc-950 w-full max-w-4xl rounded-3xl overflow-hidden border border-white/10 shadow-2xl z-10 max-h-[90vh] flex flex-col scrollbar-none"
          >
            
            {/* Close Button */}
            <button
              id="close-modal-btn"
              onClick={onClose}
              className="absolute top-4 right-4 bg-black/65 hover:bg-black/90 text-white p-2.5 rounded-full border border-white/10 transition-all hover:scale-110 active:scale-90 z-30 shadow-lg"
            >
              <X size={18} />
            </button>

            {/* Scrollable Container */}
            <div className="overflow-y-auto flex-1 scrollbar-none">
              
              {/* Media Player / Hero Header */}
              <div className="relative aspect-video w-full bg-black overflow-hidden group/player">

                {/* Simulated Fullscreen Notification */}
                <AnimatePresence>
                  {showFullscreenNotice && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute top-4 left-4 right-4 bg-[#E50914] text-white px-4 py-3 rounded-2xl text-xs font-bold flex items-center justify-between z-40 border border-red-500 shadow-2xl"
                    >
                      <span>Simulating Fullscreen Mode. In normal production, this activates HTML5 RequestFullscreen.</span>
                      <button 
                        onClick={() => setShowFullscreenNotice(false)} 
                        className="text-white hover:text-red-200 transition-colors p-1"
                      >
                        <X size={14} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                <AnimatePresence mode="wait">
                  {!isPlaying ? (
                    /* Default Cover Image with Fade */
                    <motion.div
                      key="cover"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0"
                    >
                      <img
                        src={show.backdropUrl}
                        alt={show.title}
                        className="w-full h-full object-cover filter brightness-[0.8] scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-black/30" />
                      
                      {/* Play Hover Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <button
                          id="play-trailer-hero"
                          onClick={() => setIsPlaying(true)}
                          className="flex items-center space-x-3 bg-red-600 hover:bg-red-700 text-white font-bold text-sm md:text-base px-7 py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-red-600/30 cursor-pointer"
                        >
                          <Play size={18} className="fill-current" />
                          <span>PLAY TRAILER</span>
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    /* Interactive Ambient Player Simulator */
                    <motion.div
                      key="player"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-zinc-950 flex flex-col justify-between"
                    >
                      {/* Dynamic Color Atmospheric Visualizer */}
                      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
                        <div className="absolute w-[120%] h-[120%] opacity-20 filter blur-3xl animate-pulse bg-gradient-to-tr from-red-900 via-indigo-900 to-amber-900" />
                        
                        {/* Audio-visual moving bar lines */}
                        <div className="flex items-end justify-center space-x-1 h-32 opacity-45">
                          {Array.from({ length: 30 }).map((_, i) => {
                            const randomHeight = 10 + Math.sin((videoProgress + i) * 0.5) * 40 + Math.random() * 20;
                            return (
                              <div
                                key={i}
                                className="w-1 bg-red-600 rounded-t transition-all duration-150"
                                style={{ height: `${randomHeight}px` }}
                              />
                            );
                          })}
                        </div>

                        {/* Centered Theater Text */}
                        <div className="absolute flex flex-col items-center justify-center text-center space-y-2 z-10 px-8">
                          <Film size={32} className="text-red-600 animate-spin" style={{ animationDuration: '4s' }} />
                          <p className="text-xs md:text-sm font-bold tracking-widest text-red-500 font-mono">
                            NOW STREAMING TEASER
                          </p>
                          <p className="text-white text-base md:text-xl font-black uppercase tracking-wide">
                            {show.title}
                          </p>
                          <p className="text-gray-400 text-[10px] md:text-xs font-light max-w-sm">
                            Exclusive preview loop compiled securely for our AI Studio preview viewer.
                          </p>
                        </div>
                      </div>

                      {/* Video Controls Bar */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent z-20 space-y-3">
                        
                        {/* Timeline Progress Slider */}
                        <div className="relative flex items-center group/timeline">
                          <div className="absolute h-1.5 left-0 right-0 bg-white/20 rounded-full" />
                          <div
                            className="absolute h-1.5 left-0 bg-red-600 rounded-full"
                            style={{ width: `${videoProgress}%` }}
                          />
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={videoProgress}
                            onChange={(e) => setVideoProgress(parseFloat(e.target.value))}
                            className="w-full h-3 appearance-none bg-transparent cursor-pointer relative z-10 opacity-0 group-hover/timeline:opacity-100 focus:outline-none"
                          />
                          <div
                            className="absolute w-3.5 h-3.5 bg-red-600 rounded-full border border-white pointer-events-none transform -translate-x-1/2 z-10 group-hover/timeline:scale-110"
                            style={{ left: `${videoProgress}%` }}
                          />
                        </div>

                        {/* Controls Bottom Row */}
                        <div className="flex items-center justify-between text-white text-xs md:text-sm">
                          
                          {/* Playback Controls */}
                          <div className="flex items-center space-x-4">
                            <button
                              onClick={() => setIsPlaying(!isPlaying)}
                              className="hover:text-red-500 transition-colors"
                            >
                              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                            </button>
                            <button
                              onClick={() => setVideoProgress(0)}
                              className="hover:text-red-500 transition-colors"
                              title="Restart"
                            >
                              <RotateCcw size={16} />
                            </button>
                            <span className="font-mono text-gray-300">
                              {formatTime(elapsedSeconds)} / {formatTime(totalSeconds)}
                            </span>
                          </div>

                          {/* Volume & Fullscreen */}
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1.5 group/volume">
                              <button
                                onClick={() => setIsMuted(!isMuted)}
                                className="hover:text-red-500 transition-colors"
                              >
                                {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                              </button>
                              <input
                                type="range"
                                min="0"
                                max="100"
                                value={isMuted ? 0 : volume}
                                onChange={(e) => {
                                  setVolume(parseInt(e.target.value));
                                  setIsMuted(false);
                                }}
                                className="w-16 h-1 bg-white/20 appearance-none rounded-full cursor-pointer focus:outline-none"
                              />
                            </div>
                            <button
                              onClick={() => {
                                setShowFullscreenNotice(true);
                                setTimeout(() => setShowFullscreenNotice(false), 4000);
                              }}
                              className="hover:text-red-500 transition-colors"
                            >
                              <Maximize2 size={16} />
                            </button>
                          </div>

                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Information / Details Block */}
              <div className="p-6 md:p-8 space-y-6">
                
                {/* Title & Actions Row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-3">
                      <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight">
                        {show.title}
                      </h2>
                      {show.koreanTitle && (
                        <span className="bg-red-600/10 border border-red-600/30 text-[#E50914] text-xs font-bold font-mono px-2 py-0.5 rounded">
                          {show.koreanTitle}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#E50914] font-bold uppercase tracking-widest">
                      {show.type === 'drama' ? 'Drama Series' : 'Blockbuster Movie'}
                    </p>
                  </div>

                  {/* Add to Watchlist Button */}
                  <button
                    id="modal-watchlist-btn"
                    onClick={() => onToggleWatchlist(show)}
                    className={`flex items-center space-x-2 border transition-all duration-200 px-5 py-2.5 rounded-full font-bold text-xs hover:scale-105 active:scale-95 ${
                      isInWatchlist
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400'
                        : 'bg-transparent border-white/20 text-white hover:border-[#E50914] hover:text-[#E50914]'
                    }`}
                  >
                    {isInWatchlist ? <Check size={14} /> : <Plus size={14} />}
                    <span>{isInWatchlist ? 'ON WATCHLIST' : 'ADD TO MY LIST'}</span>
                  </button>
                </div>

                {/* Grid Metadata columns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/5">
                  
                  {/* Left stats columns */}
                  <div className="md:col-span-2 space-y-4">
                    
                    {/* Inline Stats list */}
                    <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm font-semibold text-gray-300">
                      
                      {/* Rating badge */}
                      <div className="flex items-center space-x-1 text-yellow-400 bg-yellow-400/10 border border-yellow-400/20 px-2 py-0.5 rounded">
                        <Star size={12} className="fill-current" />
                        <span>{show.rating} Rating</span>
                      </div>

                      {/* Year */}
                      <span className="bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                        {show.year}
                      </span>

                      {/* Season / Episode Info */}
                      {show.type === 'drama' && (
                        <span className="bg-red-600/10 border border-red-600/20 text-red-400 px-2.5 py-0.5 rounded flex items-center space-x-1">
                          <Clock size={12} />
                          <span>{show.seasonCount} Season ({show.episodeCount} Episodes)</span>
                        </span>
                      )}

                      {show.duration && (
                        <span className="bg-indigo-600/10 border border-indigo-600/20 text-indigo-400 px-2.5 py-0.5 rounded">
                          {show.duration}
                        </span>
                      )}
                    </div>

                    {/* Full Description */}
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed font-light">
                      {show.description}
                    </p>

                    {/* Key features */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {show.features?.map((feature, i) => (
                        <span
                          key={i}
                          className="text-[10px] uppercase tracking-wider font-extrabold bg-zinc-900 border border-white/10 px-3 py-1 rounded text-gray-400"
                        >
                          ✦ {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right cast/director info */}
                  <div className="bg-zinc-900/50 p-4 rounded-2xl border border-white/5 text-xs md:text-sm space-y-4 self-start">
                    <div>
                      <span className="text-gray-400 font-bold block mb-1">Director</span>
                      <span className="text-white font-medium">{show.director}</span>
                    </div>

                    <div>
                      <span className="text-gray-400 font-bold block mb-1">Starring Cast</span>
                      <ul className="text-white font-medium space-y-1">
                        {show.cast.map((actor, idx) => (
                          <li key={idx} className="flex items-center space-x-1.5">
                            <span className="w-1 h-1 bg-red-600 rounded-full" />
                            <span>{actor}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="text-gray-400 font-bold block mb-1">Genres</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {show.genres.map((genre, idx) => (
                          <span
                            key={idx}
                            className="bg-black text-[10px] font-bold text-red-500 border border-red-500/20 px-2 py-0.5 rounded"
                          >
                            {genre}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
