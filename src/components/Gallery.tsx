import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, Maximize, HeartPulse, Sparkles } from 'lucide-react';
import { GALLERY_DATA } from '../data';
import { getResolvedImageUrl } from '../utils/imageResolver';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Building' | 'ICU' | 'Rooms' | 'Reception' | 'Staff'>('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = ['All', 'Building', 'Reception', 'ICU', 'Rooms', 'Staff'] as const;

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_DATA;
    return GALLERY_DATA.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.15),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-4">
          <span className="text-accent uppercase font-extrabold tracking-widest text-xs">
            Infrastructure Visual Album
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white leading-tight">
            Our Hospital Gallery
          </h1>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            Take a visual tour of our sanitized intensive care units, high-dependency private rooms, and automated diagnostic cleanrooms.
          </p>
        </div>
      </section>

      {/* Filter Options & Gallery Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2.5 justify-center mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                id={`btn-gal-filter-${cat.toLowerCase()}`}
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                  isActive
                    ? 'bg-primary border-primary text-white shadow-md shadow-blue-500/10'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm'
                }`}
              >
                {cat === 'All' ? 'All Wards & Units' : `${cat} view`}
              </button>
            );
          })}
        </div>

        {/* Gallery Image Grid with Interactive Stagger */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout animate-pulse">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-slate-200 bg-white h-72 cursor-pointer"
                onClick={() => setSelectedImage(getResolvedImageUrl(item.image))}
              >
                {/* Images */}
                <img
                  src={getResolvedImageUrl(item.image)}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 duration-500 transition-transform"
                  referrerPolicy="no-referrer"
                />

                {/* Glass Overlap Hover State */}
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center border border-white/25 hover:scale-110 active:scale-95 duration-200">
                    <Maximize className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Static Text overlay at bottom always visible with subtle background */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-900/40 to-transparent p-4">
                  <span className="bg-white/10 text-white text-[9px] uppercase tracking-widest font-black px-2 py-0.5 rounded backdrop-blur-md">
                    {item.category}
                  </span>
                  <h4 className="font-bold text-white text-xs mt-1.5 leading-snug truncate">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state if any */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/60 max-w-sm mx-auto space-y-3">
            <Camera className="w-10 h-10 text-slate-300 mx-auto" />
            <h4 className="font-display font-semibold text-slate-800">No items available</h4>
            <p className="text-xs text-slate-500">Check back later for updated clinic facilities photographs.</p>
          </div>
        )}
      </section>

      {/* Lightbox full-screen Overlay Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/95 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            {/* Close Trigger Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 hover:scale-110 active:scale-95 duration-200 focus:outline-none cursor-pointer"
              aria-label="Close Preview"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Click outside to close helper */}
            <div className="absolute inset-0" onClick={() => setSelectedImage(null)} />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative max-w-5xl max-h-[85vh] w-full overflow-hidden rounded-2xl shadow-2xl border border-white/10 z-10"
            >
              <img
                src={selectedImage || ''}
                alt="Selected Hospital Facility Zoomed View"
                className="w-full h-full object-contain mx-auto rounded-xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
