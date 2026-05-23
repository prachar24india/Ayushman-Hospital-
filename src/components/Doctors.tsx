import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Calendar, 
  Phone, 
  Mail, 
  Languages, 
  Clock, 
  Award, 
  ChevronRight, 
  UserCheck, 
  Filter, 
  ShieldCheck 
} from 'lucide-react';
import { DOCTORS_DATA, DEPARTMENTS_DATA } from '../data';
import { getResolvedImageUrl } from '../utils/imageResolver';

interface DoctorsProps {
  onPageChange: (page: string) => void;
  setSelectedDoctorId?: (id: string) => void;
}

export default function Doctors({ onPageChange, setSelectedDoctorId }: DoctorsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpec, setSelectedSpec] = useState('All');

  // Gather unique specializations for filter tags
  const specializations = useMemo(() => {
    const specs = new Set<string>();
    specs.add('All');
    DOCTORS_DATA.forEach(d => specs.add(d.specialization));
    return Array.from(specs);
  }, []);

  // Filter doctors list based on search term and selected specs
  const filteredDoctors = useMemo(() => {
    return DOCTORS_DATA.filter((doc) => {
      const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            doc.qualification.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            doc.specialization.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesSpec = selectedSpec === 'All' || doc.specialization === selectedSpec;

      return matchesSearch && matchesSpec;
    });
  }, [searchQuery, selectedSpec]);

  const handleBookDoctor = (doctorId: string) => {
    if (setSelectedDoctorId) {
      setSelectedDoctorId(doctorId);
    }
    onPageChange('appointment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.15),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-4">
          <span className="text-accent uppercase font-extrabold tracking-widest text-xs">
            Qualified Medical Board
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white leading-tight">
            Our Specialist Doctors
          </h1>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            Consult with highly qualified clinicians with verified training parameters tracking orthopedic, maternal, trauma, and pathology care.
          </p>
        </div>
      </section>

      {/* Interactive Filters and Search Bar Section */}
      <section className="py-10 bg-white border-b border-slate-100 shadow-sm relative z-20">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-6 items-center justify-between">
          
          {/* Tag Filter pills */}
          <div className="flex flex-wrap gap-2 items-center justify-center md:justify-start w-full md:w-auto">
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1 mr-2">
              <Filter className="w-4 h-4 text-primary" />
              <span>Filter Sector:</span>
            </span>
            {specializations.map((spec) => {
              const isActive = spec === selectedSpec;
              return (
                <button
                  id={`btn-doc-filter-${spec.replace(/\s+/g, '-').toLowerCase()}`}
                  key={spec}
                  onClick={() => setSelectedSpec(spec)}
                  className={`px-4 py-2 text-xs font-semibold rounded-full border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-primary border-primary text-white shadow shadow-blue-500/10'
                      : 'bg-slate-50 border-slate-200/60 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {spec === 'All' ? 'All Specialists' : spec}
                </button>
              );
            })}
          </div>

          {/* Search container */}
          <div className="relative w-full md:w-80 shrink-0">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              id="doc-search-input"
              type="text"
              autoComplete="off"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search doctor, degrees, or disease..."
              className="w-full bg-slate-50 border border-slate-200 rounded-full pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-slate-800"
            />
          </div>

        </div>
      </section>

      {/* Main Doctors Board Grid Layout */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <AnimatePresence mode="popLayout">
          {filteredDoctors.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {filteredDoctors.map((doc) => (
                <motion.div
                  key={doc.id}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row gap-6 relative overflow-hidden"
                >
                  {/* Doctor Thumbnail */}
                  <div className="w-full md:w-44 h-56 rounded-2xl overflow-hidden shrink-0 relative bg-slate-50">
                    <img
                      src={getResolvedImageUrl(doc.image)}
                      alt={doc.name}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 bg-primary text-white text-[9px] uppercase font-black tracking-wider px-2 py-0.5 rounded-md shadow-sm">
                      {doc.experience} Experience
                    </div>
                  </div>

                  {/* Doctor Info Detail Grid */}
                  <div className="grow flex flex-col justify-between">
                    <div className="space-y-3">
                      <div>
                        <span className="text-[10px] font-extrabold text-accent uppercase tracking-widest block mb-0.5">
                          {doc.specialization}
                        </span>
                        <h3 className="font-display font-black text-slate-900 text-lg leading-tight flex items-center gap-1.5">
                          <span>{doc.name}</span>
                          <ShieldCheck className="w-4.5 h-4.5 text-teal-500 fill-teal-100 shrink-0" title="State-Verified Practitioner" />
                        </h3>
                        <p className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-wide">
                          {doc.role}
                        </p>
                      </div>

                      <div className="flex gap-2 items-start text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <Award className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="font-medium font-sans leading-relaxed whitespace-pre-line">{doc.qualification}</span>
                      </div>

                      <p className="text-slate-500 text-xs leading-relaxed">
                        {doc.about}
                      </p>

                      {/* Display spoken languages & timing */}
                      <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-3">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Languages Spoken</span>
                          <div className="flex flex-wrap gap-1">
                            {doc.languages.map((lang, idx) => (
                              <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] font-medium px-2 py-0.5 rounded">
                                {lang}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Timing Hours</span>
                          <span className="text-xs text-slate-700 font-bold flex items-center gap-1">
                            <Clock className="w-3 h-3 text-secondary" />
                            <span>{doc.timing}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Schedule Booking */}
                    <div className="border-t border-slate-100 pt-4 mt-6 flex flex-wrap gap-3 items-center justify-between">
                      <div className="text-[11px] text-slate-500 font-medium">
                        OPD Days: <strong className="text-slate-700">{doc.days.join(', ')}</strong>
                      </div>
                      <button
                        id={`btn-doc-list-book-${doc.id}`}
                        onClick={() => handleBookDoctor(doc.id)}
                        className="bg-primary hover:bg-primary/95 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-wider"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book Consultation</span>
                      </button>
                    </div>

                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200/60 max-w-xl mx-auto space-y-4">
              <span className="text-slate-400 text-4xl block">🔍</span>
              <h3 className="font-display font-bold text-slate-900 text-lg">No doctors match your filters</h3>
              <p className="text-slate-500 text-xs px-6">
                Try revising your typed keywords or reset the specialization filter tag to "All Specialists".
              </p>
              <button
                id="btn-doc-filter-reset"
                onClick={() => { setSearchQuery(''); setSelectedSpec('All'); }}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold py-2.5 px-4 rounded-xl transition-colors"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
