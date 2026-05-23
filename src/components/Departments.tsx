import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HeartPulse, 
  Flame, 
  Baby, 
  Scissors, 
  FlaskConical, 
  Activity, 
  CheckCircle, 
  Clock, 
  ArrowRight,
  Stethoscope,
  ChevronRight,
  ShieldAlert,
  UserCheck
} from 'lucide-react';
import { DEPARTMENTS_DATA, DOCTORS_DATA, HOSPITAL_CONTACT_INFO } from '../data';
import { getResolvedImageUrl } from '../utils/imageResolver';

interface DepartmentsProps {
  onPageChange: (page: string) => void;
  setSelectedDeptId?: (id: string) => void;
}

export default function Departments({ onPageChange, setSelectedDeptId }: DepartmentsProps) {
  const [activeDeptId, setActiveDeptId] = useState('medicine');

  // Map icon strings to Lucide components
  const getIcon = (iconName: string, className: string = "w-6 h-6") => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'Baby': return <Baby className={className} />;
      case 'Flame': return <ShieldAlert className={className} />;
      case 'Scissors': return <Scissors className={className} />;
      case 'FlaskConical': return <FlaskConical className={className} />;
      default: return <HeartPulse className={className} />;
    }
  };

  const activeDept = DEPARTMENTS_DATA.find(d => d.id === activeDeptId) || DEPARTMENTS_DATA[0];

  // Find doctors mapped to active department
  const activeDocs = DOCTORS_DATA.filter(doc => activeDept.doctors.includes(doc.id));

  const handleBookDept = () => {
    if (setSelectedDeptId) {
      setSelectedDeptId(activeDept.id);
    }
    onPageChange('appointment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.15),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-4">
          <span className="text-accent uppercase font-extrabold tracking-widest text-xs">
            Centers of Clinical Excellence
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white">
            Our Medical Departments
          </h1>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            Providing highly trusted primary consulting, laparoscopic keyhole surgeries, orthopedics, maternity and trauma services under experienced panels.
          </p>
        </div>
      </section>

      {/* Main Department Explorer Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Department Selection Rail */}
          <div className="lg:col-span-4 space-y-3.5">
            <div className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest block mb-4 px-2">
                Departments Directory
              </span>
              <div className="flex flex-col gap-2">
                {DEPARTMENTS_DATA.map((dep) => {
                  const isActive = dep.id === activeDeptId;
                  return (
                    <button
                      id={`btn-dept-sidebar-${dep.id}`}
                      key={dep.id}
                      onClick={() => setActiveDeptId(dep.id)}
                      className={`w-full flex items-center justify-between text-left p-4 rounded-xl font-display font-bold text-sm transition-all cursor-pointer ${
                        isActive
                          ? 'bg-primary text-white shadow-lg shadow-blue-500/10'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-100'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg transition-colors ${
                          isActive ? 'bg-white/20 text-white' : 'bg-white text-primary shadow'
                        }`}>
                          {getIcon(dep.icon, "w-4 h-4")}
                        </div>
                        <span>{dep.name}</span>
                      </div>
                      <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'translate-x-1' : 'opacity-40'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick emergency dispatch helpline inside panel */}
            <div className="bg-gradient-to-tr from-slate-900 to-slate-950 p-6 rounded-2xl text-white space-y-4 border border-slate-800 shadow-xl">
              <div className="flex items-center gap-2 text-rose-400">
                <ShieldAlert className="w-5 h-5 animate-pulse" />
                <span className="font-bold uppercase text-xs tracking-wider">24/7 Trauma Rail</span>
              </div>
              <h4 className="font-display font-bold text-base">Direct Surgical & Multi-Organ ICU support</h4>
              <p className="text-slate-400 text-xs leading-normal">
                Admitted under state certified critical specialists instantly with zero-wait time protocols.
              </p>
              <a 
                href={`tel:${HOSPITAL_CONTACT_INFO.emergencyPhone}`} 
                className="w-full bg-rose-600 hover:bg-rose-700 text-white text-center font-bold text-xs py-3.5 px-4 rounded-xl block transition-colors shadow"
              >
                Call Hotline: {HOSPITAL_CONTACT_INFO.emergencyPhone}
              </a>
            </div>
          </div>

          {/* Right Column: Detailed Explorer View with Transition animations */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDeptId}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl overflow-hidden shadow-md border border-slate-100 flex flex-col h-full"
              >
                {/* Image Banner representing clinical context */}
                <div className="h-64 sm:h-80 relative overflow-hidden bg-slate-900">
                  <img
                    src={getResolvedImageUrl(activeDept.image)}
                    alt={activeDept.name}
                    className="w-full h-full object-cover opacity-80"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-teal-500 text-white flex items-center justify-center shadow">
                        {getIcon(activeDept.icon, "w-6 h-6")}
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-accent tracking-widest block">Medical Center</span>
                        <h2 className="font-display font-black text-2xl sm:text-3xl tracking-tight">{activeDept.name}</h2>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Information Sections */}
                <div className="p-6 sm:p-10 space-y-8">
                  {/* Detailed Description */}
                  <div className="space-y-3">
                    <h3 className="font-display font-bold text-slate-900 text-lg sm:text-xl">Clinical Description</h3>
                    <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line font-sans">
                      {activeDept.longDescription}
                    </p>
                  </div>

                  {/* Dual Grid: Core Facilities & Services Included */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-100">
                    {/* Specialty Sub-Services */}
                    <div className="space-y-4">
                      <h4 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider text-primary">
                        Under Specialty Care
                      </h4>
                      <ul className="space-y-2.5">
                        {activeDept.services.map((serv, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start">
                            <div className="w-4 h-4 rounded-full bg-cyan-100 text-cyan-600 shrink-0 flex items-center justify-center mt-0.5">
                              <CheckCircle className="w-3 h-3" />
                            </div>
                            <span className="text-slate-700 text-xs sm:text-sm font-medium">{serv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Infrastructure Facilities */}
                    <div className="space-y-4">
                      <h4 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider text-secondary">
                        Infrastructure Facilities
                      </h4>
                      <ul className="space-y-2.5">
                        {activeDept.facilities.map((fac, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start text-slate-700">
                            <div className="w-4 h-4 rounded-full bg-teal-100 text-teal-600 shrink-0 flex items-center justify-center mt-0.5">
                              <CheckCircle className="w-3 h-3" />
                            </div>
                            <span className="text-slate-700 text-xs sm:text-sm font-medium">{fac}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>



                  {/* Immediate Action Buttons */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
                    <div className="text-left">
                      <p className="text-xs text-slate-500 font-medium leading-none mb-1">Make an Immediate booking under</p>
                      <h4 className="font-bold text-slate-900 text-sm">{activeDept.name}</h4>
                    </div>
                    <button
                      id="btn-dept-book-cta"
                      onClick={handleBookDept}
                      className="bg-primary hover:bg-primary/95 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl flex items-center gap-1.5 transition-all shadow cursor-pointer uppercase tracking-wider"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Book Consultation</span>
                    </button>
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>
    </div>
  );
}
