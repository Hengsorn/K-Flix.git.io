import { useState, useRef, useEffect } from 'react';
import { Search, Star, ChevronLeft, ChevronRight, SlidersHorizontal, Film, ArrowUpDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Show, GenreType, SortOption } from '../types';
import ShowCard from './ShowCard';

interface MoviesSectionProps {
  shows: Show[];
  onCardClick: (show: Show) => void;
  onPlayClick: (show: Show) => void;
  onToggleWatchlist: (show: Show) => void;
  watchlist: string[];
}

export default function MoviesSection({
  shows,
  onCardClick,
  onPlayClick,
  onToggleWatchlist,
  watchlist
}: MoviesSectionProps) {
  const [sectionTab, setSectionTab] = useState<'movies' | 'series' | 'originals'>('movies');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<GenreType | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const [minRating, setMinRating] = useState<number>(6.0);
  const [isRatingSliding, setIsRatingSliding] = useState(false);

  const carouselRef = useRef<HTMLDivElement>(null);

  // Filter shows by Section Type
  let processedShows = [...shows];

  if (sectionTab === 'movies') {
    processedShows = processedShows.filter((show) => show.type === 'movie');
  } else if (sectionTab === 'series') {
    processedShows = processedShows.filter((show) => show.type === 'drama');
  } else if (sectionTab === 'originals') {
    // Show premium rating dramas
    processedShows = processedShows.filter((show) => show.rating >= 8.5);
  }

  // Filter by search query
  if (searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase();
    processedShows = processedShows.filter(
      (show) =>
        show.title.toLowerCase().includes(query) ||
        show.description.toLowerCase().includes(query) ||
        show.cast.some((c) => c.toLowerCase().includes(query)) ||
        show.director.toLowerCase().includes(query)
    );
  }

  // Filter by Genre
  if (selectedGenre !== 'All') {
    processedShows = processedShows.filter((show) =>
      show.genres.includes(selectedGenre)
    );
  }

  // Filter by min rating (interactive slider)
  processedShows = processedShows.filter((show) => show.rating >= minRating);

  // Apply sorting
  if (sortBy === 'latest') {
    processedShows.sort((a, b) => b.year - a.year);
  } else if (sortBy === 'year') {
    processedShows.sort((a, b) => b.year - a.year || b.rating - a.rating);
  } else if (sortBy === 'alphabetical') {
    processedShows.sort((a, b) => a.title.localeCompare(b.title));
  }

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      const scrollAmount = clientWidth * 0.75;
      carouselRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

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
    <section id="movies-section" className="relative max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-8 select-none border-t border-white/5">
      
      {/* Row 1: Section Tab Selectors + Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Navigation Tabs */}
        <div className="flex items-center space-x-6 border-b border-white/10 pb-1">
          <button
            id="movies-tab"
            onClick={() => {
              setSectionTab('movies');
              setSelectedGenre('All');
            }}
            className={`text-lg font-black tracking-wider transition-all pb-3 relative ${
              sectionTab === 'movies' ? 'text-white font-extrabold' : 'text-gray-400 hover:text-white'
            }`}
          >
            Movies
            {sectionTab === 'movies' && (
              <motion.div layoutId="moviesActiveLine" className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E50914] rounded-full" />
            )}
          </button>
          
          <button
            id="series-tab"
            onClick={() => {
              setSectionTab('series');
              setSelectedGenre('All');
            }}
            className={`text-lg font-black tracking-wider transition-all pb-3 relative ${
              sectionTab === 'series' ? 'text-white font-extrabold' : 'text-gray-400 hover:text-white'
            }`}
          >
            Series
            {sectionTab === 'series' && (
              <motion.div layoutId="moviesActiveLine" className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E50914] rounded-full" />
            )}
          </button>

          <button
            id="originals-tab"
            onClick={() => {
              setSectionTab('originals');
              setSelectedGenre('All');
            }}
            className={`text-lg font-black tracking-wider transition-all pb-3 relative ${
              sectionTab === 'originals' ? 'text-white font-extrabold' : 'text-gray-400 hover:text-white'
            }`}
          >
            Original Series
            {sectionTab === 'originals' && (
              <motion.div layoutId="moviesActiveLine" className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E50914] rounded-full" />
            )}
          </button>
        </div>

        {/* Live Search Bar */}
        <div className="relative max-w-md w-full">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
            <Search size={18} />
          </div>
          <input
            id="search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search titles, actors, directors..."
            className="w-full bg-zinc-900/60 hover:bg-zinc-900/90 focus:bg-black text-white text-sm pl-11 pr-4 py-3 rounded-full border border-white/10 focus:border-[#E50914] outline-none transition-all duration-300 placeholder-gray-500 shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs text-gray-500 hover:text-white"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Category Pills (matching the screenshot) */}
      <div className="flex items-center space-x-2 overflow-x-auto scrollbar-none py-1.5">
        {genres.map((genre) => (
          <button
            id={`movies-genre-${genre.toLowerCase()}`}
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            className={`px-4.5 py-2 rounded-full text-xs md:text-sm font-bold tracking-wide transition-all duration-300 whitespace-nowrap cursor-pointer hover:scale-105 active:scale-95 ${
              selectedGenre === genre
                ? 'bg-[#E50914] text-white shadow shadow-[#E50914]/20'
                : 'bg-black border border-white/10 text-white hover:bg-zinc-900 hover:border-white/30'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Row 3: Sort Badges & Interactive Rating Slider (matching screenshot aesthetics) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-zinc-950/60 p-4 rounded-2xl border border-white/5">
        
        {/* Sorting options */}
        <div className="flex items-center space-x-3 text-xs md:text-sm">
          <span className="text-gray-400 font-bold uppercase tracking-wider">Sort by:</span>
          
          <div className="flex items-center space-x-2">
            {/* Latest Badge */}
            <button
              id="sort-latest"
              onClick={() => setSortBy('latest')}
              className={`px-3.5 py-1.5 rounded-full font-bold text-xs tracking-wide transition-all ${
                sortBy === 'latest' ? 'bg-[#E50914] text-white' : 'bg-zinc-900 text-gray-300 hover:text-white'
              }`}
            >
              Latest
            </button>
            
            {/* Year Badge */}
            <button
              id="sort-year"
              onClick={() => setSortBy('year')}
              className={`px-3.5 py-1.5 rounded-full font-bold text-xs tracking-wide border transition-all flex items-center space-x-1 ${
                sortBy === 'year'
                  ? 'bg-[#E50914] text-white border-transparent'
                  : 'bg-transparent border-white/10 text-gray-300 hover:border-white/30 hover:text-white'
              }`}
            >
              <span>Year</span>
              <span className="text-[10px]">▼</span>
            </button>

            {/* A-Z Badge */}
            <button
              id="sort-az"
              onClick={() => setSortBy('alphabetical')}
              className={`px-3.5 py-1.5 rounded-full font-bold text-xs tracking-wide border transition-all flex items-center space-x-1 ${
                sortBy === 'alphabetical'
                  ? 'bg-[#E50914] text-white border-transparent'
                  : 'bg-transparent border-white/10 text-gray-300 hover:border-white/30 hover:text-white'
              }`}
            >
              <span>A-z</span>
              <span className="text-[10px]">▼</span>
            </button>
          </div>
        </div>

        {/* Rating Slider (converts the screenshot indicator to active control) */}
        <div className="flex items-center space-x-4 max-w-xs w-full">
          <div className="flex items-center space-x-1.5 text-yellow-500 font-bold text-xs">
            <Star size={14} className="fill-current text-yellow-500" />
            <span className="text-white">Min Rating:</span>
          </div>

          <div className="flex-1 relative flex items-center group">
            {/* Slider track background */}
            <div className="absolute h-1 left-0 right-0 bg-zinc-800 rounded-full" />
            
            {/* Active filled track */}
            <div
              className="absolute h-1 left-0 bg-[#E50914] rounded-full"
              style={{ width: `${((minRating - 5) / 5) * 100}%` }}
            />
            
            <input
              id="rating-slider-input"
              type="range"
              min="5.0"
              max="10.0"
              step="0.1"
              value={minRating}
              onChange={(e) => setMinRating(parseFloat(e.target.value))}
              onMouseDown={() => setIsRatingSliding(true)}
              onMouseUp={() => setIsRatingSliding(false)}
              className="w-full h-4 appearance-none bg-transparent cursor-pointer relative z-10 focus:outline-none opacity-0 group-hover:opacity-100 transition-opacity md:opacity-100"
              style={{
                WebkitAppearance: 'none'
              }}
            />
            
            {/* Custom Thumb handler matching screenshot */}
            <div
              className={`absolute w-3.5 h-3.5 bg-white rounded-full border-2 border-[#E50914] pointer-events-none transform -translate-x-1/2 z-10 transition-transform ${
                isRatingSliding ? 'scale-125 shadow-lg shadow-[#E50914]/50' : 'group-hover:scale-110'
              }`}
              style={{ left: `${((minRating - 5) / 5) * 100}%` }}
            />
          </div>

          <span className="text-xs font-black bg-zinc-900 border border-white/10 px-2.5 py-1 rounded text-[#E50914] tracking-wider select-none font-mono">
            {minRating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Row 4: Horizontal Scrolling Carousel Wrapper with Arrow controls */}
      <div className="relative group/carousel">
        {/* Left sliding button arrow */}
        <button
          id="slide-left"
          onClick={() => scroll('left')}
          className="absolute -left-4 md:-left-6 top-[40%] transform -translate-y-1/2 w-11 h-11 rounded-full bg-black/85 border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-zinc-900 hover:border-red-600/50 z-20 shadow-xl opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 pointer-events-auto"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Carousel Grid content container */}
        <div
          ref={carouselRef}
          className="flex space-x-6 overflow-x-auto scrollbar-none py-4 px-1"
          style={{
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          <AnimatePresence mode="popLayout">
            {processedShows.length > 0 ? (
              processedShows.map((show) => (
                <div
                  key={show.id}
                  className="flex-shrink-0 w-[45%] sm:w-[30%] md:w-[22%] lg:w-[15%] select-none"
                  style={{ scrollSnapAlign: 'start' }}
                >
                  <ShowCard
                    show={show}
                    onCardClick={onCardClick}
                    onPlayClick={onPlayClick}
                    onToggleWatchlist={onToggleWatchlist}
                    isInWatchlist={watchlist.includes(show.id)}
                  />
                </div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full py-16 text-center text-gray-400 font-medium"
              >
                No movies match current query or rating parameters.
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedGenre('All');
                    setMinRating(6.0);
                  }}
                  className="block mx-auto mt-2 text-xs font-bold text-[#E50914] hover:underline uppercase tracking-widest"
                >
                  Reset all filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right sliding button arrow */}
        <button
          id="slide-right"
          onClick={() => scroll('right')}
          className="absolute -right-4 md:-right-6 top-[40%] transform -translate-y-1/2 w-11 h-11 rounded-full bg-black/85 border border-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-zinc-900 hover:border-red-600/50 z-20 shadow-xl opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 pointer-events-auto"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
