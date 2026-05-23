import { PhoneCall, ShieldAlert, Award, HeartPulse, HelpCircle, CheckCircle, Clock } from 'lucide-react';
import { HOSPITAL_CONTACT_INFO } from '../data';

export default function EmergencyCare() {
  const ambulanceFacts = [
    { title: 'Integrated ICU Telemetry', desc: 'Active cardiac vital tracking screens transmitting patient diagnostic benchmarks directly to base doctors in real time.' },
    { title: 'Advanced Oxygen Reservoirs', desc: 'Long-running dual oxygen line cylinders matching high critical patient ventilation needs.' },
    { title: 'Skilled Critical Care EMTs', desc: 'Our advanced emergency medical crew is fully trained in cardiac arrest protocols, CPR, and trauma reduction.' }
  ];

  const triageGuide = [
    { cond: 'Acute Chest Pain / Stroke', action: `Sit patient in comfortable resting pose, administer prescribed aspirin if advised, call ${HOSPITAL_CONTACT_INFO.emergencyPhone} immediately.`, label: 'Cardiac Protocols' },
    { cond: 'Severe Bone Fracture / Spine Trauma', action: 'Avoid unnecessary movement of the neck or limbs. Apply soft padding. Call specialized ambulance to avoid injury spread.', label: 'Ortho Protocols' },
    { cond: 'Deep Cuts & Excess Bleeding', action: 'Apply clean direct pressure with sterile clothes. Elevate bleeding region. Drive/haul to Emergency Gatel immediately.', label: 'Trauma Protocols' }
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Red Alert Banner */}
      <section className="bg-gradient-to-tr from-red-650 to-rose-700 text-white py-16 relative overflow-hidden bg-red-600">
        {/* Animated Background Lights representing alarm */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-4">
          <span className="bg-white/10 border border-white/20 text-white text-xs uppercase font-extrabold px-3 py-1 rounded-full animate-bounce inline-block">
            🚨 Highly Responsive Critical Trauma Unit
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white leading-tight">
            24/7 Level-1 Trauma & Emergency Wards
          </h1>
          <p className="text-red-100 text-base max-w-2xl mx-auto">
            Our specialized ICU and emergency critical care clinics operate round the clock, 365 days a year to optimize treatment times.
          </p>
        </div>
      </section>

      {/* Main Hotline Panels */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Immediate Medical Helpline */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-red-100 shadow-md flex flex-col justify-between hover:shadow-lg transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100">
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-display font-black text-slate-900 text-lg sm:text-xl">
                Immediate Trauma & Triage Desk
              </h3>
              <p className="text-slate-550 text-xs sm:text-sm leading-relaxed">
                Our in-house disaster management specialists are on active duty 24/7. Direct dial triggers instant response dispatch and specialist preparation at the ER entrance.
              </p>
            </div>
            <div className="border-t border-slate-100 pt-6 mt-6">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Direct Dial Trauma Desk</p>
              <a 
                href={`tel:${HOSPITAL_CONTACT_INFO.emergencyPhone}`}
                className="w-full bg-red-650 hover:bg-red-700 bg-red-600 text-white text-center font-bold text-base sm:text-lg py-4 rounded-xl block shadow-md transition-colors"
              >
                Call Helpline: {HOSPITAL_CONTACT_INFO.emergencyPhone}
              </a>
            </div>
          </div>

          {/* Card 2: 24/7 Advanced Ambulance Fleet */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cyan-100 shadow-md flex flex-col justify-between hover:shadow-lg transition-all">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center border border-cyan-100">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="font-display font-black text-slate-900 text-lg sm:text-xl">
                24/7 Advanced ICU-on-wheels Ambulance
              </h3>
              <p className="text-slate-550 text-xs sm:text-sm leading-relaxed">
                Equipped with emergency oxygen supply, transport ventilators, defibrillators, and multi-channel modular vital monitors. Dispatched within 2 minutes of validated calls.
              </p>
            </div>
            <div className="border-t border-slate-100 pt-6 mt-6">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Dispatch Ambulance Fleet</p>
              <a 
                href={`tel:${HOSPITAL_CONTACT_INFO.ambulancePhone}`}
                className="w-full bg-slate-900 hover:bg-slate-950 text-white text-center font-bold text-base sm:text-lg py-4 rounded-xl block shadow-md transition-colors"
              >
                Call Fleet: {HOSPITAL_CONTACT_INFO.ambulancePhone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Ambulance Capabilities */}
      <section className="py-20 bg-slate-150 border-t border-b border-slate-200/60 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="text-primary uppercase font-extrabold tracking-widest text-xs">Ambulance Support Capabilities</span>
            <h2 className="font-display font-extrabold text-3xl text-slate-900">Advanced Oxygen & ICU Fleet</h2>
            <p className="text-gray-500 text-xs sm:text-sm">Explore core highlights integrated extensively inside our emergency ambulance fleet.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ambulanceFacts.map((fact, idx) => (
              <div key={idx} className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-100 flex flex-col items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white text-primary shadow-sm flex items-center justify-center border border-slate-200 shrink-0">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-base mb-1.5">{fact.title}</h4>
                  <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{fact.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Triage Guidelines */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-rose-650 text-rose-600 uppercase font-extrabold tracking-widest text-xs">Patient Safety Guide</span>
          <h2 className="font-display font-extrabold text-3xl text-slate-900">First-Aid Stabilization Protocols</h2>
          <p className="text-gray-500 text-xs sm:text-sm">Carry out these critical guidelines for safe trauma transition while waiting for ambulance Arrival.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {triageGuide.map((g, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-150 shadow-sm space-y-4">
              <span className="bg-rose-50 text-rose-600 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md block w-fit border border-rose-100">
                {g.label}
              </span>
              <h3 className="font-display font-bold text-slate-900 text-base">
                {g.cond}
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {g.action}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-blue-50/50 border border-blue-100 p-6 rounded-2xl max-w-3xl mx-auto text-center space-y-2">
          <h4 className="font-semibold text-slate-900 text-base">Ayushman Emergency Standard Guarantee</h4>
          <p className="text-xs text-slate-500 max-w-2xl mx-auto">
            Our trauma and triage desk works in unified collaboration with our critical surgery operators to map zero hospital discharge processing of crucial ambulance cases.
          </p>
        </div>
      </section>
    </div>
  );
}
