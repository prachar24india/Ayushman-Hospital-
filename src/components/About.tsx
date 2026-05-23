import { motion } from 'motion/react';
import { 
  Building, 
  Heart, 
  Award, 
  Users, 
  CheckCircle, 
  ShieldCheck, 
  Activity, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { HOSPITAL_CONTACT_INFO, DOCTORS_DATA } from '../data';
import { getResolvedImageUrl } from '../utils/imageResolver';

interface AboutProps {
  onPageChange: (page: string) => void;
  setSelectedDoctorId?: (id: string) => void;
}

export default function About({ onPageChange, setSelectedDoctorId }: AboutProps) {
  const values = [
    {
      icon: Award,
      title: 'Clinical Excellence',
      description: 'Deploying the best clinical minds and the highest standards of diagnostic equipment to minimize treatment errors.'
    },
    {
      icon: Heart,
      title: 'Patient-First Empathy',
      description: 'Understanding that healing is both biological and emotional. Our nurses are trained to treat patients like physical family.'
    },
    {
      icon: ShieldCheck,
      title: 'Sterilized Integrity',
      description: 'Rigorous zero-pathogen environments in our surgical OTs and ICU wards. NABL laboratory hygiene protocols are maintained daily.'
    }
  ];

  const highlights = [
    '24/7 Fast-Response Ambulance Dispatch Fleet to cover Begusarai & surrounding cities.',
    'Highly modern modular Laminar-Flow Operation Theatres minimizing post-op infections.',
    'Dedicated high-acuity Neonatal Intensive Care Unit (NICU) with incubator monitors.',
    'Cashless and panel TPA insurance processing desk matching all central and state health schemes.',
    'Fully automated biochemistry labs processing blood analytics in real time.',
  ];

  return (
    <div className="w-full bg-slate-50/50 text-slate-800 min-h-screen">
      {/* Serene Soft Light Banner */}
      <section className="relative py-24 sm:py-32 overflow-hidden border-b border-blue-100/50 bg-gradient-to-b from-sky-50 via-indigo-50/30 to-slate-50/50">
        {/* Soft Pastel Ambient Glows */}
        <div className="absolute inset-0 z-0 opacity-60">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-sky-200/50 blur-[130px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-teal-100/40 blur-[120px] pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-6">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-100 to-blue-100/80 border border-sky-200/60 px-4 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase text-sky-800 shadow-sm backdrop-blur-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
            <span>About Our Institution</span>
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 leading-tight"
          >
            Ayushman Hospital Begusarai
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
          >
            The pioneer of premium healthcare, trauma recovery, and mother care suites in Begusarai, Bihar. Bringing international diagnostics directly to your family.
          </motion.p>
        </div>
      </section>

      {/* Hospital Introduction with Soft Pastels */}
      <section className="py-24 relative z-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          {/* Left info box */}
          <div className="lg:col-span-6 space-y-7">
            <span className="text-sky-600 font-extrabold uppercase tracking-widest text-xs block">
              Who We Are
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-950 leading-tight">
              An Oasis of Compassionate Healthcare
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              Ayushman Hospital Begusarai is committed to providing affordable, quality, and compassionate healthcare for every family. Our hospital proudly offers Ayushman Bharat Card (PM-JAY) facility, enabling eligible patients to receive cashless treatment and essential medical services with ease. With experienced doctors, modern medical infrastructure, emergency care, maternity services, and patient-focused treatment, we strive to make advanced healthcare accessible to the people of Begusarai and nearby areas.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-100">
              <div className="bg-sky-50/50 border border-sky-100/80 p-4 rounded-2xl shadow-sm">
                <h4 className="font-display font-black text-3xl sm:text-4xl text-sky-600">4+</h4>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-extrabold mt-1">Specialist Doctors</p>
              </div>
              <div className="bg-sky-50/50 border border-sky-100/80 p-4 rounded-2xl shadow-sm">
                <h4 className="font-display font-black text-3xl sm:text-4xl text-sky-600">150+</h4>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-extrabold mt-1">Hygienic Beds</p>
              </div>
            </div>
          </div>

          {/* Right graphics */}
          <div className="lg:col-span-6">
            <div className="relative group max-w-md mx-auto lg:max-w-none">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-sky-200 via-blue-200 to-teal-100 rounded-[36px] blur-lg opacity-40 group-hover:opacity-60 transition duration-1000" />
              
              <div className="relative bg-white p-3 rounded-[32px] border border-blue-100/70 shadow-xl overflow-hidden h-[450px]">
                <img
                  src={getResolvedImageUrl("/src/assets/images/regenerated_image_1779357655932.png")}
                  alt="Ayushman Hospital Specialists Team"
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-[1.01] transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-slate-900 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-blue-100/50 shadow-lg">
                  <span className="text-[10px] font-black text-sky-600 uppercase tracking-widest block mb-1">Our Base Guarantee</span>
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    "Every patient is a sacred trust. Our goal is high-quality care with complete billing transparency."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Frame with Soft Pastel Gradients */}
      <section className="py-24 bg-gradient-to-b from-white to-sky-50/40 border-t border-b border-blue-100/40 relative">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          <div className="bg-white p-8 sm:p-10 rounded-[28px] border border-blue-100/60 hover:border-sky-300/40 hover:shadow-md transition-all duration-300 space-y-5 flex flex-col justify-between group">
            <div className="space-y-4">
              <h3 className="font-display font-black text-2xl text-slate-900">Our Noble Mission</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                To alleviate physical suffering and support critical patient outcomes by consolidating highly accurate diagnostic technology, ethical medical guidelines, and immediate critical emergency support at optimal cost limits.
              </p>
            </div>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-[28px] border border-blue-100/60 hover:border-sky-300/40 hover:shadow-md transition-all duration-300 space-y-5 flex flex-col justify-between group">
            <div className="space-y-4">
              <h3 className="font-display font-black text-2xl text-slate-900">Our Strategic Vision</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                To be nationally recognized as the premier healthcare oasis of North Bihar. Transforming treatment parameters by expanding pediatric specialties, trauma life-support infrastructure, and research-led cardiac centers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-sky-600 uppercase font-extrabold tracking-widest text-xs block">Our Ideology</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900">Why Choose Ayushman Hospital</h2>
            <p className="text-slate-600 text-sm">We combine institutional reliability with deep community compassion.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div 
                  key={i} 
                  className="bg-slate-50/50 p-8 rounded-[28px] border border-slate-100/80 hover:border-sky-200/50 hover:bg-white hover:shadow-lg hover:shadow-sky-500/5 transition-all duration-300 flex flex-col items-start gap-5 group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white text-sky-600 group-hover:text-sky-700 shadow-sm flex items-center justify-center border border-slate-150 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 text-lg mb-2.5 group-hover:text-sky-600 transition-colors">{v.title}</h4>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">{v.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modern Facilities Highlights with Serene Light Blues */}
      <section className="py-24 bg-gradient-to-b from-white to-sky-50/30 border-t border-b border-blue-100/30">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          {/* Left: Graphic List */}
          <div className="lg:col-span-6 space-y-7">
            <span className="text-sky-600 font-extrabold uppercase tracking-widest text-xs block">Inside the Campus</span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900">Fully Certified Infrastructure</h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Our high-vigilance campus NH-31 layout is custom built with specialized focus on medical workflows, patient support ease, and zero-contamination protocols.
            </p>

            <div className="space-y-4">
              {highlights.map((hl, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-5 h-5 rounded-full bg-sky-50 text-sky-600 border border-sky-100/60 shrink-0 flex items-center justify-center mt-0.5 shadow-sm">
                    <CheckCircle className="w-3 h-3" />
                  </div>
                  <span className="text-slate-600 text-xs sm:text-sm font-sans leading-tight font-medium">{hl}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <button
                id="btn-about-book"
                onClick={() => onPageChange('appointment')}
                className="bg-secondary hover:bg-secondary/90 hover:scale-103 active:scale-97 duration-200 text-white font-bold px-7 py-4 rounded-2xl shadow-md hover:shadow-cyan-500/10 flex items-center gap-2 cursor-pointer transition-all tracking-wide text-xs sm:text-sm uppercase"
              >
                <span>Schedule An Offline Visit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Layout Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-4 sm:space-y-6">
              <div className="rounded-3xl overflow-hidden h-44 shadow-md border border-sky-100/55 group">
                <img
                  src="https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=500"
                  alt="Modern ICU and Patient Care Facility"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="bg-white p-6 rounded-3xl border border-sky-100/50 text-center shadow-sm">
                <h4 className="font-display font-black text-3xl text-sky-600">24/7</h4>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black mt-2 font-sans">Laboratory & Trauma</p>
              </div>
            </div>

            <div className="space-y-4 sm:space-y-6 pt-6">
              <div className="bg-gradient-to-br from-sky-50 to-blue-50 border border-sky-100 p-6 rounded-3xl text-center shadow-sm">
                <h4 className="font-display font-black text-3xl text-sky-700">NABH</h4>
                <p className="text-[10px] text-sky-600 uppercase tracking-widest font-black mt-2 font-sans">Strict Quality Guidelines</p>
              </div>
              <div className="rounded-3xl overflow-hidden h-44 shadow-md border border-sky-100/55 group">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=500"
                  alt="Premium Private Suite interior"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ayushman Bharat Card Facility (PM-JAY) */}
      <section className="py-24 bg-gradient-to-r from-emerald-50 via-teal-50/20 to-emerald-50/50 text-center relative overflow-hidden border-t border-emerald-100/50">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-7">
          <div className="mx-auto inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 mb-2 shadow-sm border border-emerald-200">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl leading-tight text-slate-900">
            Ayushman Bharat Card Facility <span className="text-emerald-600 text-2xl sm:text-3xl block mt-2">(PM-JAY)</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            We are proud to be empanelled under the Ayushman Bharat Pradhan Mantri Jan Arogya Yojana. Eligible patients can receive up to <span className="font-extrabold text-emerald-700">₹5 Lakhs</span> of cashless medical treatment per family, per year at our hospital facility.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
             <div className="bg-white px-4 py-2.5 rounded-xl border border-emerald-100 shadow-sm flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span className="text-xs sm:text-sm font-bold text-slate-700 truncate">Cashless Admittance</span>
             </div>
             <div className="bg-white px-4 py-2.5 rounded-xl border border-emerald-100 shadow-sm flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span className="text-xs sm:text-sm font-bold text-slate-700 truncate">Major Surgeries Covered</span>
             </div>
             <div className="bg-white px-4 py-2.5 rounded-xl border border-emerald-100 shadow-sm flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                <span className="text-xs sm:text-sm font-bold text-slate-700 truncate">Zero Documentation Fee</span>
             </div>
          </div>

          <div className="pt-6">
            <button
              id="btn-about-pmjay"
              onClick={() => {
                onPageChange('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-emerald-600 hover:bg-emerald-700 hover:scale-105 active:scale-95 duration-200 text-white font-bold px-8 py-4 rounded-xl text-xs sm:text-sm leading-none inline-flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/20 transition-all"
            >
              <span>Enquire About PM-JAY</span>
              <ArrowRight className="w-4 h-4 text-white font-bold" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
