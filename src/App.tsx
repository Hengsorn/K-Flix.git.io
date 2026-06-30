import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Star, Tv, Film, Heart, Info, Mail, Phone, ExternalLink, Settings, ShieldCheck, CreditCard, X } from 'lucide-react';
import { Show } from './types';
import { showsData } from './data/shows';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrendsSection from './components/TrendsSection';
import MoviesSection from './components/MoviesSection';
import ShowDetailModal from './components/ShowDetailModal';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [selectedShow, setSelectedShow] = useState<Show | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Profile preferences state
  const [profileName, setProfileName] = useState('K-Flix Enthusiast');
  const [profileAvatarColor, setProfileAvatarColor] = useState('bg-red-600');
  const [profileEmail, setProfileEmail] = useState('hengvisal827@gmail.com');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Load Watchlist from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('kflix_watchlist');
    if (saved) {
      try {
        setWatchlist(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading watchlist', e);
      }
    }
  }, []);

  // Sync Watchlist to LocalStorage
  const handleToggleWatchlist = (show: Show) => {
    let updated: string[];
    if (watchlist.includes(show.id)) {
      updated = watchlist.filter((id) => id !== show.id);
    } else {
      updated = [...watchlist, show.id];
    }
    setWatchlist(updated);
    localStorage.setItem('kflix_watchlist', JSON.stringify(updated));
  };

  const handleOpenDetail = (show: Show) => {
    setSelectedShow(show);
    setIsDetailOpen(true);
  };

  const handlePlayTeaser = (show: Show) => {
    setSelectedShow(show);
    setIsDetailOpen(true);
    // Note: Detail modal starts teaser simulation immediately when opened with playing active
  };

  // Find the featured show: "SAVE ME" or fallback
  const featuredShow = showsData.find((show) => show.id === 'save-me') || showsData[0];

  // Watchlisted shows filtered
  const watchlistedShows = showsData.filter((show) => watchlist.includes(show.id));

  // FAQ list for Help Section
  const faqs = [
    { q: 'What is K-Flix?', a: 'K-Flix is an immersive streaming preview catalog dedicated to high-production Korean dramas and movies. Re-designed dynamically for high responsiveness.' },
    { q: 'Can I watch full episodes here?', a: 'This is a premium high-fidelity interactive prototype. Selecting "WATCH" launches customized cinematic teasers and simulated high-definition video teasers.' },
    { q: 'How do I add dramas to my watchlist?', a: 'Simply hover over any poster card and click the plus icon, or click "ADD LIST" inside the main header or detailed information modal.' },
    { q: 'Does this persist across sessions?', a: 'Yes! Your custom watchlist is safely stored in browser LocalStorage, meaning your saved shows are saved even if you close the tab.' },
    { q: 'Can I access this on mobile?', a: 'Absolutely! The layout is 100% responsive, utilizing flexible CSS grid, touch-friendly hover actions, and collapsible drawer navigation.' }
  ];

  return (
    <div id="app-root" className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      
      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onProfileClick={() => setActiveTab('profil')}
      />

      {/* Main Content Area with Routing transitions */}
      <main className="pb-12 pt-16">
        <AnimatePresence mode="wait">
          
          {/* HOME TAB */}
          {activeTab === 'home' && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {/* Massive Featured Hero Banner */}
              <Hero
                featuredShow={featuredShow}
                onPlayClick={handlePlayTeaser}
                onDetailClick={handleOpenDetail}
                isInWatchlist={watchlist.includes(featuredShow.id)}
                onToggleWatchlist={handleToggleWatchlist}
              />

              {/* Trends Now Horizontal Segment */}
              <TrendsSection
                shows={showsData}
                onCardClick={handleOpenDetail}
                onPlayClick={handlePlayTeaser}
                onToggleWatchlist={handleToggleWatchlist}
                watchlist={watchlist}
              />

              {/* Movies Grid Segment with Interactive Rating Slider */}
              <MoviesSection
                shows={showsData}
                onCardClick={handleOpenDetail}
                onPlayClick={handlePlayTeaser}
                onToggleWatchlist={handleToggleWatchlist}
                watchlist={watchlist}
              />
            </motion.div>
          )}

          {/* PROFIL TAB (Account Details + My Watchlist) */}
          {activeTab === 'profil' && (
            <motion.div
              key="profil-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-12"
            >
              {/* Title Header */}
              <div className="border-b border-white/10 pb-6">
                <h2 className="text-3xl md:text-5xl font-black tracking-tight">MY PROFILE</h2>
                <p className="text-gray-400 text-sm mt-1">Manage account credentials, themes, and check your watchlists.</p>
              </div>

              {/* Account Settings Dashboard Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Account card info */}
                <div className="bg-zinc-950 border border-white/5 p-6 rounded-3xl space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 rounded-2xl ${profileAvatarColor} flex items-center justify-center text-white text-2xl font-black shadow-lg`}>
                      {profileName.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{profileName}</h3>
                      <p className="text-xs text-red-500 font-semibold tracking-wider uppercase font-mono">Premium Account</p>
                    </div>
                  </div>

                  {/* Details forms */}
                  <div className="space-y-4 pt-4 border-t border-white/5 text-xs md:text-sm">
                    {isEditingProfile ? (
                      <div className="space-y-3">
                        <div>
                          <label className="text-[10px] font-bold text-gray-500 uppercase">Profile Display Name</label>
                          <input
                            type="text"
                            value={profileName}
                            onChange={(e) => setProfileName(e.target.value)}
                            className="w-full bg-zinc-900 border border-white/10 p-2.5 rounded text-white text-sm outline-none focus:border-red-600"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-gray-500 uppercase">Account Email Address</label>
                          <input
                            type="email"
                            value={profileEmail}
                            onChange={(e) => setProfileEmail(e.target.value)}
                            className="w-full bg-zinc-900 border border-white/10 p-2.5 rounded text-white text-sm outline-none focus:border-red-600"
                          />
                        </div>
                        <div className="flex space-x-2 pt-1">
                          <button
                            onClick={() => setIsEditingProfile(false)}
                            className="bg-red-600 text-white font-bold text-xs px-4 py-2 rounded hover:bg-red-700"
                          >
                            Save Details
                          </button>
                          <button
                            onClick={() => setIsEditingProfile(false)}
                            className="bg-zinc-800 text-white font-bold text-xs px-4 py-2 rounded hover:bg-zinc-700"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex justify-between py-1 border-b border-white/5">
                          <span className="text-gray-400">Email</span>
                          <span className="text-white font-medium">{profileEmail}</span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/5">
                          <span className="text-gray-400">Membership</span>
                          <span className="text-white font-medium flex items-center space-x-1.5">
                            <ShieldCheck size={14} className="text-emerald-500" />
                            <span>Active Elite Plan</span>
                          </span>
                        </div>
                        <div className="flex justify-between py-1 border-b border-white/5">
                          <span className="text-gray-400">Next Billing</span>
                          <span className="text-white font-medium">July 23, 2026</span>
                        </div>
                        <button
                          onClick={() => setIsEditingProfile(true)}
                          className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs px-4 py-2.5 rounded-lg w-full justify-center transition-colors mt-2"
                        >
                          <Settings size={14} />
                          <span>EDIT ACCOUNT PROFILE</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Profile Customize Colors and Stats */}
                <div className="bg-zinc-950 border border-white/5 p-6 rounded-3xl flex flex-col justify-between">
                  <div className="space-y-4">
                    <h4 className="text-sm font-black uppercase tracking-wider text-gray-400">Customize Theme Color</h4>
                    <div className="flex items-center space-x-3">
                      {[
                        { color: 'bg-red-600', name: 'Net Red' },
                        { color: 'bg-indigo-600', name: 'Indi Glow' },
                        { color: 'bg-emerald-600', name: 'Jade' },
                        { color: 'bg-amber-600', name: 'Gold' },
                        { color: 'bg-fuchsia-600', name: 'Neon' }
                      ].map((item) => (
                        <button
                          key={item.color}
                          onClick={() => setProfileAvatarColor(item.color)}
                          className={`w-8 h-8 rounded-full ${item.color} border-2 transition-all ${
                            profileAvatarColor === item.color ? 'border-white scale-110 shadow-lg' : 'border-transparent scale-90 opacity-70 hover:opacity-100'
                          }`}
                          title={item.name}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5 space-y-3 mt-4 lg:mt-0">
                    <h4 className="text-sm font-black uppercase tracking-wider text-gray-400">Streaming Statistics</h4>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="bg-black/50 p-3 rounded-2xl border border-white/5">
                        <span className="text-2xl font-black text-red-500 font-mono">{watchlist.length}</span>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mt-1">Watchlisted</p>
                      </div>
                      <div className="bg-black/50 p-3 rounded-2xl border border-white/5">
                        <span className="text-2xl font-black text-red-500 font-mono">148h</span>
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold mt-1">Hours Watched</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Simulated payment management */}
                <div className="bg-zinc-950 border border-white/5 p-6 rounded-3xl space-y-4 flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-wider text-gray-400 mb-2">Payment Details</h4>
                    <div className="flex items-center space-x-3 bg-black/60 p-3.5 rounded-2xl border border-white/5">
                      <CreditCard className="text-red-500" size={24} />
                      <div className="text-xs">
                        <p className="text-white font-bold">•••• •••• •••• 8270</p>
                        <p className="text-gray-500">Exp: 09/29 • IDN Bank</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 text-xs text-gray-400 space-y-1 font-light leading-relaxed">
                    <p>Subscription tier: Ultra-HD 4K + High Frame Rate Atmos Sound.</p>
                    <p className="text-[10px] text-gray-500 font-mono">Connected safely from Jakarta IDN.</p>
                  </div>
                </div>

              </div>

              {/* My Personal Watchlist Display Section */}
              <div className="space-y-6 pt-6 border-t border-white/5">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-red-600/10 rounded-lg text-red-500">
                    <Heart size={20} className="fill-current" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-wide uppercase">
                    My Watchlist ({watchlistedShows.length})
                  </h3>
                </div>

                {watchlistedShows.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-8">
                    {watchlistedShows.map((show) => (
                      <div key={show.id} className="relative group/saved">
                        {/* Remove float button */}
                        <button
                          onClick={() => handleToggleWatchlist(show)}
                          className="absolute -top-2 -right-2 bg-red-600 hover:bg-red-700 text-white rounded-full p-1.5 z-20 shadow-md border border-black/40 transition-transform scale-0 group-hover/saved:scale-100 cursor-pointer"
                          title="Remove"
                        >
                          <X size={12} />
                        </button>
                        
                        {/* Styled Cover Poster Card */}
                        <div onClick={() => handleOpenDetail(show)} className="cursor-pointer">
                          <div className="aspect-[2/3] w-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 relative group-hover/saved:border-red-600/50 shadow">
                            <img src={show.posterUrl} alt={show.title} className="w-full h-full object-cover" />
                            {show.koreanTitle && (
                              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-black/40 px-2 py-0.5 rounded text-white text-[10px] font-mono tracking-widest font-black uppercase text-center w-[80%] truncate">
                                {show.koreanTitle}
                              </div>
                            )}
                          </div>
                          <div className="mt-2 text-center">
                            <h4 className="text-xs md:text-sm font-bold text-white group-hover/saved:text-red-500 transition-colors truncate">{show.title}</h4>
                            <p className="text-[10px] text-gray-500 font-mono mt-0.5">{show.year} • ★ {show.rating}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-zinc-950/40 border border-dashed border-white/10 rounded-3xl py-16 text-center text-gray-500 space-y-3">
                    <p className="font-medium text-sm">Your Watchlist is currently empty.</p>
                    <p className="text-xs max-w-sm mx-auto text-gray-600 leading-relaxed font-light">
                      Explore shows on the homepage or filtered categories and click "+ ADD LIST" to build your custom K-Flix collection.
                    </p>
                    <button
                      onClick={() => setActiveTab('home')}
                      className="bg-[#E50914] hover:bg-red-700 text-white font-bold text-xs px-5 py-2.5 rounded-full shadow transition-all hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      EXPLORE HOME SHOWS
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* DRAMA TAB (Grid with categories filter) */}
          {activeTab === 'drama' && (
            <motion.div
              key="drama-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12"
            >
              <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6 mb-8">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-3xl font-black text-white uppercase tracking-wider">K-Drama Catalog</h2>
                  <p className="text-gray-400 text-xs mt-1">Explore top Korean serial releases, thrilling season stories, and romance.</p>
                </div>
              </div>
              
              <TrendsSection
                shows={showsData}
                onCardClick={handleOpenDetail}
                onPlayClick={handlePlayTeaser}
                onToggleWatchlist={handleToggleWatchlist}
                watchlist={watchlist}
              />
            </motion.div>
          )}

          {/* MOVIE TAB (Grid with rating filter, search, sort) */}
          {activeTab === 'movie' && (
            <motion.div
              key="movie-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12"
            >
              <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-6 mb-8">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-3xl font-black text-white uppercase tracking-wider">Korean Movies Hub</h2>
                  <p className="text-gray-400 text-xs mt-1">Find edge-of-your-seat blockbusters, thrillers, crime suspense and fantasy releases.</p>
                </div>
              </div>
              
              <MoviesSection
                shows={showsData}
                onCardClick={handleOpenDetail}
                onPlayClick={handlePlayTeaser}
                onToggleWatchlist={handleToggleWatchlist}
                watchlist={watchlist}
              />
            </motion.div>
          )}

          {/* HELP CENTER TAB */}
          {activeTab === 'help' && (
            <motion.div
              key="help-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-5xl mx-auto px-4 md:px-8 py-16 space-y-12"
            >
              {/* Heading */}
              <div className="text-center space-y-4">
                <div className="inline-flex p-3.5 bg-red-600/10 rounded-2xl border border-red-600/20 text-[#E50914] mb-2 shadow-inner">
                  <HelpCircle size={32} />
                </div>
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">K-Flix Help Desk</h2>
                <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto font-light leading-relaxed">
                  Have questions about our simulated cinematic player, catalog filters, or watchlist bookmarking? We are here to support you.
                </p>
              </div>

              {/* FAQ Accordions Grid */}
              <div className="space-y-4 bg-zinc-950/50 p-6 md:p-8 rounded-3xl border border-white/5 shadow-xl">
                <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-wide border-b border-white/5 pb-3">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="bg-zinc-900/60 p-4 rounded-2xl border border-white/5 space-y-2">
                      <h4 className="text-sm md:text-base font-black text-white tracking-wide">Q: {faq.q}</h4>
                      <p className="text-xs md:text-sm text-gray-400 leading-relaxed font-light">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Information cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Contact Email support Card */}
                <div className="bg-zinc-950 border border-white/5 p-6 rounded-3xl space-y-3">
                  <Mail size={24} className="text-red-500" />
                  <h4 className="text-base font-black text-white uppercase tracking-wide">Email Customer Support</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">
                    Send detailed tickets or query forms to our helpdesk. Responses are typically returned within 24 hours.
                  </p>
                  <a
                    href="mailto:hengvisal827@gmail.com"
                    className="inline-flex items-center space-x-1.5 text-red-500 font-bold text-xs hover:underline uppercase tracking-widest pt-2"
                  >
                    <span>support@k-flix.id</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

                {/* Hotlines Card */}
                <div className="bg-zinc-950 border border-white/5 p-6 rounded-3xl space-y-3">
                  <Phone size={24} className="text-red-500" />
                  <h4 className="text-base font-black text-white uppercase tracking-wide">Call Direct Hotlines</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-light">
                    Direct access to Indonesian local assistance teams for billing help, device credentials, and connection setup.
                  </p>
                  <a
                    href="tel:+6282345678910"
                    className="inline-flex items-center space-x-1.5 text-red-500 font-bold text-xs hover:underline uppercase tracking-widest pt-2"
                  >
                    <span>(+62) 823 45678910</span>
                    <ExternalLink size={12} />
                  </a>
                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Global Details & Cinematic Player Modal Popup */}
      <ShowDetailModal
        show={selectedShow}
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setSelectedShow(null);
        }}
        onToggleWatchlist={handleToggleWatchlist}
        isInWatchlist={selectedShow ? watchlist.includes(selectedShow.id) : false}
      />

      {/* Footer component (exact match for screenshot columns and attributes) */}
      <Footer />

    </div>
  );
}
