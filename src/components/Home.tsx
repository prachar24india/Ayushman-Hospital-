import { motion } from 'motion/react';
import { 
  HeartPulse, 
  PhoneCall, 
  Calendar, 
  ArrowRight, 
  ShieldAlert, 
  Award, 
  Clock, 
  CheckCircle, 
  UserCheck, 
  ChevronRight, 
  Building,
  Heart
} from 'lucide-react';
import { 
  DEPARTMENTS_DATA, 
  DOCTORS_DATA, 
  SERVICES_DATA, 
  GALLERY_DATA, 
  TESTIMONIALS_DATA, 
  HOSPITAL_CONTACT_INFO,
  HERO_IMAGE_PATH 
} from '../data';
import { getResolvedImageUrl } from '../utils/imageResolver';

interface HomeProps {
  onPageChange: (page: string) => void;
  setSelectedDoctorId?: (id: string) => void;
}

export default function Home({ onPageChange, setSelectedDoctorId }: HomeProps) {
  // Let us map Lucide icons for departments
  const iconMap: { [key: string]: any } = {
    Stethoscope: HeartPulse,
    Activity: Heart,
    Baby: HeartPulse,
    Flame: ShieldAlert,
    Scissors: Heart,
    FlaskConical: HeartPulse,
  };

  const stats = [
    { value: '10+', label: 'Years of Excellence' },
    { value: '4+', label: 'Specialist Doctors' },
    { value: '24/7', label: 'Emergency Support' },
    { value: '2+', label: 'Modular Surgical OTs' },
  ];

  const handleBookDoctor = (doctorId: string) => {
    if (setSelectedDoctorId) {
      setSelectedDoctorId(doctorId);
    }
    onPageChange('appointment');
  };

  return (
    <div className="w-full">
      {/* 1. Full Screen Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center bg-gradient-to-b from-[#081A36] via-[#0D2447] to-[#040D1A] pt-[150px] pb-[90px] overflow-hidden border-b border-white/5 text-white">
        {/* Background Image with high clarity and contrast */}
        <div className="absolute inset-0 z-0 opacity-[0.85] mix-blend-normal">
          <img
            src={getResolvedImageUrl(HERO_IMAGE_PATH)}
            alt="Ayushman Hospital Begusarai Exterior Accent"
            className="w-full h-full object-cover object-center scale-100 transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          {/* Rich gradient overlay to preserve readability without washing out the image */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#081A36]/80 via-[#0D2447]/50 to-[#040D1A]/90" />
        </div>

        {/* Ambient Decorative Light Bulbs */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-cyan-500/20 blur-[130px] pointer-events-none hero-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-teal-500/15 blur-[160px] pointer-events-none hero-pulse" />

        {/* Main Hero Container */}
        <div className="w-full max-w-7xl mx-auto px-4 relative z-10 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
            
            {/* Left Column: Headlines & CTA */}
            <div className="lg:col-span-7 space-y-7 text-center lg:text-left flex flex-col items-center lg:items-start">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500/15 to-cyan-500/15 border border-teal-500/30 px-4 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase text-teal-300 shadow-md backdrop-blur-md"
              >
                <Award className="w-3.5 h-3.5 text-teal-400" />
                <span>The Most Trusted Hospital in Bihar</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-display font-black text-5xl sm:text-7xl lg:text-[4.75rem] tracking-tight leading-tight text-white"
              >
                Ayushman Hospital Begusarai
                <span className="block text-2xl sm:text-4xl lg:text-[2.5rem] mt-4 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-455 to-cyan-400 drop-shadow-sm font-extrabold pb-1">
                  Trusted Care for Every Family
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed font-sans"
              >
                24/7 High-Vigilance Emergency Care, highly advanced modular surgical OTs, and empathetic specialists. Offering international standards of diagnosis and trauma recovery within Begusarai city limits.
              </motion.p>

              {/* Action Buttons Link */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap justify-center lg:justify-start gap-4 pt-3 w-full"
              >
                <button
                  id="hero-btn-book"
                  onClick={() => onPageChange('appointment')}
                  className="bg-secondary hover:bg-secondary/90 hover:scale-103 active:scale-97 duration-200 text-white font-bold px-7 py-4 rounded-2xl shadow-lg hover:shadow-cyan-500/20 flex items-center gap-2 cursor-pointer transition-all tracking-wide text-sm"
                >
                  <Calendar className="w-4 h-4" />
                  <span>BOOK APPOINTMENT</span>
                </button>
                <button
                  id="hero-btn-emergency"
                  onClick={() => onPageChange('emergency-care')}
                  className="bg-rose-600 hover:bg-rose-700 hover:scale-103 active:scale-97 duration-200 text-white font-bold px-7 py-4 rounded-2xl shadow-lg hover:shadow-rose-600/20 flex items-center gap-2 cursor-pointer transition-all tracking-wide text-sm"
                >
                  <ShieldAlert className="w-4 h-4 " />
                  <span>EMERGENCY HELP</span>
                </button>
              </motion.div>

              {/* Micro Badges inside Hero */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap justify-center lg:justify-start gap-5 pt-7 border-t border-white/10 w-full max-w-md mt-6"
              >
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs font-bold font-sans uppercase tracking-wider">Cashless TPA</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs font-bold font-sans uppercase tracking-wider">Modern ICU</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-xs font-bold font-sans uppercase tracking-wider">24/7 Pharmacy</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Beautiful Hospital Photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative group max-w-md w-full">
                {/* Decorative glowing gradient backdrop matching teal theme */}
                <div className="absolute -inset-1.5 bg-gradient-to-r from-teal-500 via-cyan-400 to-emerald-500 rounded-[36px] blur-lg opacity-40 group-hover:opacity-60 transition duration-1000 group-hover:duration-250 animate-pulse-slow" />
                
                <div className="relative bg-slate-900/40 backdrop-blur-xl p-3.5 rounded-[32px] border border-white/15 shadow-2xl overflow-hidden">
                  <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden relative bg-slate-950">
                    <img
                      src={getResolvedImageUrl(HERO_IMAGE_PATH)}
                      alt="Ayushman Hospital Begusarai Premium Building Facade"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Caption badge overlay */}
                    <div className="absolute bottom-4 left-4 right-4 bg-[#0B1528]/95 backdrop-blur-md px-4.5 py-3.5 rounded-2xl border border-white/10 shadow-xl flex items-center justify-between">
                      <div>
                        <p className="text-[9px] text-teal-400 font-black uppercase tracking-widest leading-none mb-1">Hospital Facade</p>
                        <h4 className="text-xs font-bold text-white tracking-wide">Ayushman Hospital Begusarai</h4>
                      </div>
                      <span className="bg-teal-950/65 text-teal-300 border border-teal-500/20 text-[9px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider">NH-31 Highway</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. Visual Metric Grid Section */}
      <section className="relative z-20 py-16 bg-gradient-to-b from-[#040D1A] to-[#0A172C] select-none border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, i) => (
              <div 
                key={i} 
                className="text-center p-6 sm:p-8 bg-white/[0.03] backdrop-blur-md rounded-[24px] border border-white/10 hover:border-teal-400/30 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300 group"
              >
                <h4 className="font-display font-black text-4.5xl sm:text-5.5xl lg:text-6.5xl text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-400 mb-2 drop-shadow-sm group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm font-bold tracking-widest uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Departments Section */}
      <section className="py-20 bg-gradient-radial">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-secondary uppercase font-extrabold tracking-widest text-xs text-center block">
              Clinical Specialities
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
              Departmental Center of Excellence
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              We provide deep-rooted diagnostic solutions through highly specialized medical panels, featuring modular state-certified wings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEPARTMENTS_DATA.map((dep, index) => {
              return (
                <div
                  key={dep.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 border border-slate-100 flex flex-col h-full"
                >
                  <div className="h-48 relative overflow-hidden">
                    <img
                      src={getResolvedImageUrl(dep.image)}
                      alt={dep.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-white">
                        <HeartPulse className="w-5 h-5" />
                      </div>
                      <span className="text-white font-display font-bold text-base">{dep.name}</span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col grow justify-between">
                    <p className="text-gray-500 text-sm leading-relaxed mb-6">
                      {dep.shortDescription}
                    </p>

                    <div className="space-y-4">
                      {/* Facilities Snippet */}
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">Core Facilities</span>
                        <div className="flex flex-wrap gap-1.5">
                          {dep.facilities.slice(0, 2).map((fac, i) => (
                            <span key={i} className="bg-slate-100 text-slate-700 text-[10px] font-medium px-2 py-0.5 rounded">
                              {fac}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        id={`btn-home-dep-view-${dep.id}`}
                        onClick={() => {
                          onPageChange('departments');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full inline-flex items-center justify-center gap-1 bg-slate-50 hover:bg-primary hover:text-white text-primary text-xs font-bold py-3 px-4 rounded-xl transition-all"
                      >
                        <span>Explore Departments Details</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12 bg-blue-50/50 border border-blue-100 p-6 rounded-2xl max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <h4 className="font-semibold text-slate-900 text-base">Looking for other specific Clinical Solutions?</h4>
              <p className="text-xs text-slate-500">Contact our 24/7 helper helpdesk to query on treatments.</p>
            </div>
            <button
              id="btn-home-contact"
              onClick={() => onPageChange('contact')}
              className="bg-primary hover:bg-primary/95 text-white text-xs font-bold px-5 py-3 rounded-xl transition-colors shrink-0"
            >
              Contact Helpdesk
            </button>
          </div>
        </div>
      </section>

      {/* 4. Specialist Doctors Board Section */}
      <section className="py-20 bg-slate-550 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-14 gap-4">
            <div className="max-w-xl text-left space-y-2">
              <span className="text-secondary uppercase font-extrabold tracking-widest text-xs">
                Clinical Experts
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
                Meet Eminent Specialists
              </h2>
              <p className="text-gray-500 text-sm">
                Top clinical minds holding credentials from national and global premier institutes like AIIMS, PMCH, BHU and more.
              </p>
            </div>
            <button
              id="btn-home-all-doctors"
              onClick={() => {
                onPageChange('doctors');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white hover:bg-slate-50 text-primary border border-slate-200 text-xs font-bold px-5 py-3 rounded-xl transition-all shadow-sm flex items-center gap-1 cursor-pointer"
            >
              <span>View All Doctors Board</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {DOCTORS_DATA.slice(0, 2).map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group"
              >
                <div className="h-64 relative overflow-hidden bg-slate-100">
                  <img
                    src={getResolvedImageUrl(doc.image)}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-[10px] font-bold text-primary px-2.5 py-1 rounded-full shadow-sm border border-slate-200">
                    {doc.experience} Experience
                  </div>
                </div>

                <div className="p-5 grow flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-accent uppercase tracking-wide">
                      {doc.specialization}
                    </span>
                    <h3 className="font-display font-bold text-slate-900 text-base mb-1">
                      {doc.name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mb-3">
                      {doc.role}
                    </p>
                    <div className="text-[11px] text-slate-500 font-mono mb-4 leading-relaxed whitespace-pre-line font-medium border-t border-slate-100/80 pt-2 mt-2">
                      {doc.qualification}
                    </div>
                  </div>

                  <button
                    id={`btn-home-book-doc-${doc.id}`}
                    onClick={() => handleBookDoctor(doc.id)}
                    className="w-full bg-slate-50 hover:bg-secondary hover:text-white text-slate-700 text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Consult with Doctor</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Services & Ambulance Highlights */}
      <section className="py-20 bg-gradient-radial">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Frame: Premium text and highlights */}
            <div className="lg:col-span-6 space-y-6">
              <span className="bg-blue-100 text-primary text-xs font-extrabold uppercase px-3.5 py-1.5 rounded-full tracking-wider">
                Ambulance & High Critical response
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-snug">
                Advanced Ambulance Care <br />
                <span className="text-red-600 font-black">Ready 24/7</span>
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                When crisis strikes, every second matters. Ayushman Hospital Begusarai operates a certified rapid-dispatch ambulance network configured with elite cardiac life saving tech:
              </p>

              <div className="space-y-4">
                {[
                  { title: 'Telemetry ICU Integrations', desc: 'Patient vitals are transmitted in real-time to the emergency trauma panel while the ambulance is in physical transit.' },
                  { title: 'Skilled EMT Paramilitary Crew', desc: 'Qualified paramedics trained extensively in CPR, stabilization, and toxicological crisis mitigation.' },
                  { title: 'High-Velocity Road Clearance', desc: 'GPS mapped fleet that finds shortest paths to Begusarai, Barauni, Teghra, Khagaria locations.' },
                ].map((hl, x) => (
                  <div key={x} className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 shrink-0 flex items-center justify-center mt-1">
                      <CheckCircle className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{hl.title}</h4>
                      <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">{hl.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <a
                  href={`tel:${HOSPITAL_CONTACT_INFO.ambulancePhone}`}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md cursor-pointer transition-transform active:scale-95"
                >
                  <PhoneCall className="w-4 h-4 animate-ping" />
                  <span>Call Ambulance: {HOSPITAL_CONTACT_INFO.ambulancePhone}</span>
                </a>
                <button
                  id="btn-home-ambulance-learn"
                  onClick={() => onPageChange('emergency-care')}
                  className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold py-3.5 px-6 rounded-xl text-sm transition-all shadow-sm"
                >
                  View Emergency Page
                </button>
              </div>
            </div>

            {/* Right Frame: Interactive Highlight Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICES_DATA.slice(0, 4).map((serv) => (
                <div key={serv.id} className="glass-card bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-4 border border-cyan-100">
                      <HeartPulse className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-slate-900 text-base mb-1">
                      {serv.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed mb-4">
                      {serv.description.slice(0, 95)}...
                    </p>
                  </div>
                  <button
                    id={`btn-home-serv-${serv.id}`}
                    onClick={() => {
                      onPageChange('services');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-primary hover:text-accent font-bold text-xs inline-flex items-center gap-1 mt-2 hover:translate-x-1 transition-all"
                  >
                    <span>Read parameters</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Live Testimonials Section */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-150 overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-100/30 blur-[120px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
            <span className="text-teal-600 uppercase font-extrabold tracking-widest text-xs">
              Maternal & Trauma Reviews
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900">
              Vocal Blessings from Patients
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              We measure our real growth in clinical statistics and the grateful smiles of recoverees.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.map((test) => (
              <div 
                key={test.id} 
                className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/85 hover:border-teal-200/50 shadow-sm flex flex-col justify-between hover:shadow-md duration-300 transition-all text-slate-800"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4 text-emerald-500">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <span key={i} className="text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed italic mb-6">
                    "{test.comment}"
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{test.patientName}</h4>
                    <p className="text-slate-500 text-xs">{test.treatment} • Patient age {test.age}</p>
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase">{test.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact Segment with Map & Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Quick Location info & Map */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-secondary uppercase font-extrabold tracking-widest text-xs">
                Our Physical Address
              </span>
              <h2 className="font-display font-extrabold text-3xl text-slate-900">
                Where to Find Us
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                Ayushman Hospital Begusarai is strategically situated on NH-31 near Petrol Pump, 50 meters east of Jail Gate, Mahmadpur, Begusarai, Bihar. Easily reachable from neighboring Bihar districts like Samastipur, Barauni, Teghra, and Khagaria.
              </p>

              {/* Map Holder */}
              <div className="w-full h-[320px] rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                <iframe
                  title="Ayushman Hospital Begusarai Google Map Location"
                  src={HOSPITAL_CONTACT_INFO.gmapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            {/* Quick Query Form */}
            <div className="lg:col-span-5 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-100 flex flex-col justify-between shadow-sm">
              <div>
                <h3 className="font-display font-bold text-slate-900 text-xl mb-1">
                  Have an Enquiry or Query?
                </h3>
                <p className="text-slate-500 text-xs mb-6">
                  Fill out this short form and our hospital relations officer will get in touch.
                </p>

                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Thank you! Your inquiry has been received. Our clinical assistant will contact you."); }}>
                  <div>
                    <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Ramesh Kumar" 
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="e.g. +91 98765 43210" 
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Message / Query text</label>
                    <textarea 
                      rows={3} 
                      placeholder="How can we assist you?" 
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    ></textarea>
                  </div>

                  <button
                    id="btn-home-query-submit"
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors cursor-pointer text-center"
                  >
                    Submit Query
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
