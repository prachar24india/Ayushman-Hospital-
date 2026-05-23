import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HeartPulse, 
  Clock, 
  MapPin, 
  CheckCircle, 
  ShieldAlert, 
  Sparkles, 
  ArrowRight,
  ClipboardList,
  Calendar,
  Layers,
  Thermometer,
  ShieldCheck,
  Stethoscope,
  Scissors,
  Baby,
  Activity,
  Lock,
  CreditCard,
  Download,
  AlertCircle
} from 'lucide-react';
import { SERVICES_DATA, CHECKUP_PACKAGES, HOSPITAL_CONTACT_INFO } from '../data';
import { getResolvedImageUrl } from '../utils/imageResolver';
import PaymentGatewayModal from './PaymentGatewayModal';

interface ServicesProps {
  onPageChange: (page: string) => void;
  setSelectedDeptId?: (id: string) => void;
}

export default function Services({ onPageChange, setSelectedDeptId }: ServicesProps) {
  const [selectedItem, setSelectedItem] = useState<{
    id: string;
    title: string;
    price: number;
    location: string;
    isPackage?: boolean;
  } | null>(null);

  const [checkoutStep, setCheckoutStep] = useState<'none' | 'patient-form' | 'receipt'>('none');
  const [patientForm, setPatientForm] = useState({
    name: '',
    phone: '',
    email: '',
  });
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isGatewayOpen, setIsGatewayOpen] = useState(false);
  const [clearanceReceipt, setClearanceReceipt] = useState<{
    id: string;
    itemName: string;
    price: number;
    patientName: string;
    patientPhone: string;
    location: string;
    paymentMethod: string;
    txnId: string;
    date: string;
  } | null>(null);

  const getServicePrice = (servId: string) => {
    switch (servId) {
      case 'laparoscopic-surgery':
        return 2500;
      case 'gynecology-obstetrics':
        return 500;
      case '24h-emergency':
        return 1000;
      case 'orthopedic-surgery':
        return 600;
      case 'general-surgery':
        return 2000;
      case 'womens-healthcare':
        return 800;
      case 'delivery-pregnancy-care':
        return 1500;
      case 'operation-dressing':
        return 350;
      case 'ayushman-bharat':
        return 0; // Cashless card verification!
      case 'opd-consultation':
        return 250;
      case 'health-checkup':
        return 999;
      case 'emergency-treatment':
        return 1500;
      case 'minor-major-surgery':
        return 2500;
      default:
        return 500;
    }
  };

  const handleInitiatePay = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { [key: string]: string } = {};
    if (!patientForm.name.trim()) errors.name = 'Patient Full Name is required';
    const rawVal = patientForm.phone.replace(/\D/g, '');
    if (rawVal.length < 10) errors.phone = 'Input standard 10-digit mobile phone starting with 6-9';
    
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    if (selectedItem?.price === 0) {
      // Cashless flow
      handlePaymentSuccess('PMJAY-BYPASS-' + Math.floor(100000 + Math.random() * 900000), 'PM-JAY Cashless Card', 0);
    } else {
      // Trigger Payment Gateway
      setIsGatewayOpen(true);
    }
  };

  const handlePaymentSuccess = (txId: string, method: string, amountPaid: number) => {
    setIsGatewayOpen(false);
    setCheckoutStep('receipt');
    const mockId = 'PASS-' + Math.floor(100000 + Math.random() * 900000);
    const today = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
    
    setClearanceReceipt({
      id: mockId,
      itemName: selectedItem?.title || 'Hospital Service',
      price: amountPaid,
      patientName: patientForm.name,
      patientPhone: patientForm.phone,
      location: selectedItem?.location || 'General OPD Wings',
      paymentMethod: method,
      txnId: txId,
      date: today,
    });
  };

  const handleBookPackage = (pkgName: string, priceStr: string) => {
    const priceNum = parseInt(priceStr.replace(/[^\d]/g, ''));
    setSelectedItem({
      id: pkgName.toLowerCase().replace(/\s+/g, '-'),
      title: pkgName,
      price: priceNum,
      location: 'Wellness & Diagnostics Cell',
      isPackage: true
    });
    setPatientForm({ name: '', phone: '', email: '' });
    setCheckoutStep('patient-form');
    setFormErrors({});
  };

  // Map icons for display
  const getIcon = (servId: string) => {
    switch (servId) {
      case 'laparoscopic-surgery':
        return <Scissors className="w-6 h-6 text-teal-600" />;
      case 'gynecology-obstetrics':
        return <Baby className="w-6 h-6 text-teal-600" />;
      case '24h-emergency':
        return <ShieldAlert className="w-6 h-6 text-rose-600 animate-pulse" />;
      case 'orthopedic-surgery':
        return <Activity className="w-6 h-6 text-teal-600" />;
      case 'general-surgery':
        return <Scissors className="w-6 h-6 text-teal-600" />;
      case 'womens-healthcare':
        return <HeartPulse className="w-6 h-6 text-teal-600" />;
      case 'delivery-pregnancy-care':
        return <Baby className="w-6 h-6 text-teal-600" />;
      case 'operation-dressing':
        return <Thermometer className="w-6 h-6 text-teal-600" />;
      case 'ayushman-bharat':
        return <ShieldCheck className="w-6 h-6 text-teal-600" />;
      case 'opd-consultation':
        return <ClipboardList className="w-6 h-6 text-teal-600" />;
      case 'health-checkup':
        return <Stethoscope className="w-6 h-6 text-teal-600" />;
      case 'emergency-treatment':
        return <ShieldAlert className="w-6 h-6 text-rose-600 animate-pulse" />;
      case 'minor-major-surgery':
        return <Scissors className="w-6 h-6 text-teal-600" />;
      default:
        return <HeartPulse className="w-6 h-6 text-teal-600" />;
    }
  };

  // handleBookPackage is defined cleanly at the top of the component with state hooks

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.15),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-4">
          <span className="text-accent uppercase font-extrabold tracking-widest text-xs">
            Ayushman Hospital Services (From Prescription Slip)
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white leading-tight">
            Ayushman Hospital Services
          </h1>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            Official standard treatments, surgical procedures, and facility listings directly mapped from our clinical prescription slip.
          </p>
        </div>
      </section>

      {/* Grid of the 13 Core Clinical Services */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-secondary uppercase font-extrabold tracking-widest text-xs block">Prescription Directory</span>
          <h2 className="font-display font-extrabold text-3xl text-slate-900">Hospital Facilities & Treatments</h2>
          <p className="text-gray-500 text-xs sm:text-sm">Explore core diagnostic parameters, clinical locations, and specialty service parameters.</p>
        </div>

        <motion.div 
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.04,
                delayChildren: 0.05
              }
            }
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10"
        >
          {SERVICES_DATA.map((serv) => (
            <motion.div
              key={serv.id}
              variants={{
                hidden: { opacity: 0, y: 15 },
                show: { 
                  opacity: 1, 
                  y: 0, 
                  transition: { 
                    type: 'spring', 
                    stiffness: 100, 
                    damping: 15 
                  } 
                }
              }}
              className="bg-white rounded-[32px] border border-slate-200/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group hover:-translate-y-1"
            >
              {/* Service Banner Image */}
              <div className="h-56 relative overflow-hidden bg-slate-100 shrink-0">
                <img
                  src={getResolvedImageUrl(serv.image)}
                  alt={serv.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                {/* Floating Icon Wrapper */}
                <div className="absolute top-4 left-4">
                  <div className="p-3 rounded-2xl bg-white/95 backdrop-blur-md shadow-md border border-white/40 text-teal-600">
                    {getIcon(serv.id)}
                  </div>
                </div>

                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] uppercase font-black text-cyan-300 tracking-widest px-2 py-0.5 rounded bg-cyan-950/40 backdrop-blur-sm border border-cyan-500/20">
                      Standard Module
                    </span>
                  </div>
                  <h3 className="font-display font-black text-lg sm:text-xl leading-tight text-white drop-shadow-md">
                    {serv.title}
                  </h3>
                </div>
              </div>

              {/* Service Info Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                    {serv.description}
                  </p>

                  {/* Scope of capability bullet points */}
                  <div className="space-y-2.5">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Scope of Capability</span>
                    <ul className="space-y-2">
                      {serv.details.map((det, i) => (
                        <li key={i} className="flex gap-2.5 items-start text-xs text-slate-700 font-medium">
                          <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 shrink-0 flex items-center justify-center mt-0.5">
                            <CheckCircle className="w-3.5 h-3.5" />
                          </div>
                          <span className="leading-snug">{det}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Location & Availability block */}
                <div className="border-t border-slate-100 pt-5 mt-auto space-y-4">
                  <div className="flex flex-col gap-2 text-[11px] text-slate-500 font-medium font-mono">
                    <span className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                      <span className="text-slate-600">{serv.location}</span>
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-teal-500 shrink-0" />
                      <span className="text-slate-700 font-semibold">{serv.availability}</span>
                    </span>
                  </div>

                  {serv.id.includes('emergency') ? (
                    <a
                      href={`tel:${HOSPITAL_CONTACT_INFO.emergencyPhone}`}
                      className="w-full bg-red-600 hover:bg-red-700 text-center text-white py-3.5 rounded-2xl text-xs font-bold transition-all block cursor-pointer tracking-wider uppercase shadow-md shadow-red-200"
                    >
                      Immediate ER Help: {HOSPITAL_CONTACT_INFO.emergencyPhone}
                    </a>
                  ) : (
                    <div className="grid grid-cols-2 gap-2 w-full pt-1">
                      <button
                        id={`btn-serv-cta-appointment-${serv.id}`}
                        onClick={() => {
                          onPageChange('appointment');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="bg-slate-50 text-slate-700 py-3 rounded-xl text-[10px] font-bold tracking-wider transition-all text-center border border-slate-200 uppercase cursor-pointer hover:bg-slate-100 flex items-center justify-center"
                      >
                        Reserve Slot
                      </button>
                      <button
                        id={`btn-serv-cta-pay-${serv.id}`}
                        onClick={() => {
                          setSelectedItem({
                            id: serv.id,
                            title: serv.title,
                            price: getServicePrice(serv.id),
                            location: serv.location
                          });
                          setPatientForm({ name: '', phone: '', email: '' });
                          setCheckoutStep('patient-form');
                          setFormErrors({});
                        }}
                        className="bg-primary text-white py-3 rounded-xl text-[10px] font-bold tracking-wider transition-all text-center uppercase cursor-pointer hover:bg-primary/95 flex items-center justify-center gap-1 shadow-sm"
                      >
                        <CreditCard className="w-3.5 h-3.5 shrink-0" />
                        <span>Pay Online</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Interactive Section: Preventative Health checkup Packages */}
      <section className="py-20 bg-slate-100 border-t border-b border-slate-200/60 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <span className="inline-flex items-center gap-1.5 bg-cyan-100 text-cyan-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Ayushman Wellness Bundles</span>
            </span>
            <h2 className="font-display font-extrabold text-3xl text-slate-900">Preventative Health Checkup Packages</h2>
            <p className="text-gray-500 text-xs sm:text-sm">
              Early discovery of hidden metabolic anomalies is the highest form of healthcare defense. Explore our packages.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CHECKUP_PACKAGES.map((pkg, i) => {
              const isPremium = i === 2;
              return (
                <div
                  key={pkg.name}
                  className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between border relative overflow-hidden transition-all ${
                    isPremium 
                      ? 'bg-slate-900 text-white border-primary shadow-xl ring-4 ring-cyan-500/10' 
                      : 'bg-white text-slate-800 border-slate-200'
                  }`}
                >
                  {/* Decorative popular tag */}
                  {isPremium && (
                    <span className="absolute top-4 right-4 bg-cyan-500 text-slate-900 font-extrabold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-md">
                      Highly Recommended
                    </span>
                  )}

                  <div>
                    <span className={`text-[10px] uppercase font-black tracking-widest block mb-1 ${
                      isPremium ? 'text-cyan-400' : 'text-slate-400'
                    }`}>
                      Checkup Bundle
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight leading-tight mb-2">
                      {pkg.name}
                    </h3>
                    
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className={`font-display font-black text-3xl sm:text-4xl ${
                        isPremium ? 'text-white' : 'text-primary'
                      }`}>{pkg.price}</span>
                      <span className={`text-xs ${isPremium ? 'text-slate-400' : 'text-slate-500'}`}>
                        inclusive of Taxes ({pkg.tests})
                      </span>
                    </div>

                    <div className="border-t border-slate-200/60 pt-5 space-y-3">
                      <span className={`text-[10px] font-bold uppercase tracking-wider block ${
                        isPremium ? 'text-slate-400' : 'text-slate-400'
                      }`}>
                        Included Parameters
                      </span>
                      <ul className="space-y-2.5">
                        {pkg.details.map((test, idx) => (
                          <li key={idx} className="flex gap-2 items-start text-xs">
                            <div className={`w-4 h-4 rounded-full shrink-0 flex items-center justify-center mt-0.5 ${
                              isPremium ? 'bg-cyan-500/15 text-cyan-400' : 'bg-cyan-50 text-cyan-600'
                            }`}>
                              <CheckCircle className="w-3 h-3" />
                            </div>
                            <span className={isPremium ? 'text-slate-300 font-medium' : 'text-slate-600 font-medium'}>
                              {test}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <button
                    id={`btn-service-pkg-${i}`}
                    onClick={() => handleBookPackage(pkg.name, pkg.price)}
                    className={`w-full font-bold text-xs uppercase tracking-widest py-3.5 px-4 rounded-xl transition-all uppercase mt-8 block text-center cursor-pointer ${
                      isPremium
                        ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300 shadow shadow-cyan-400/20'
                        : 'bg-primary hover:bg-primary/95 text-white shadow shadow-blue-500/10'
                    }`}
                  >
                    Book & Pay health checkup bundle
                  </button>

                </div>
              );
            })}
          </div>

          {/* Diagnostic Note */}
          <div className="mt-12 bg-white/60 backdrop-blur border border-slate-200/50 p-5 rounded-2xl max-w-2xl mx-auto flex gap-3.5 items-start">
            <ShieldCheck className="w-10 h-10 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Diagnostic Guidelines:</h4>
              <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                We strongly recommend a 10-12 hour fasting window before arriving for blood extraction parameters under the bundles. Fast report verification is processable in 6 hours.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 1. PATIENT CHECKOUT DETAIL MODAL */}
      <AnimatePresence>
        {checkoutStep === 'patient-form' && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="bg-white rounded-[32px] p-6 sm:p-8 max-w-md w-full border border-slate-200 shadow-2xl relative space-y-5"
            >
              {/* Header */}
              <div className="flex justify-between items-start border-b border-slate-100 pb-3">
                <div className="text-left">
                  <span className="text-[10px] text-teal-600 font-bold uppercase tracking-widest block">Checkout Pass</span>
                  <h3 className="font-display font-black text-slate-900 text-base sm:text-lg leading-tight mt-0.5">
                    {selectedItem.title}
                  </h3>
                </div>
                <button
                  onClick={() => setCheckoutStep('none')}
                  className="text-slate-400 hover:text-slate-600 text-sm bg-slate-50 hover:bg-slate-100 w-7 h-7 rounded-full flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Price callout */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/60 flex justify-between items-baseline">
                <span className="text-xs text-slate-500 font-semibold font-sans">Payment Mapped:</span>
                <div className="flex items-baseline gap-1">
                  <span className="font-display font-black text-2xl text-primary font-mono">
                    {selectedItem.price === 0 ? 'FREE' : `₹${selectedItem.price.toLocaleString('en-IN')}`}
                  </span>
                  {selectedItem.price > 0 && <span className="text-[10px] text-slate-450 font-bold">INR</span>}
                </div>
              </div>

              {/* Form details */}
              <form onSubmit={handleInitiatePay} className="space-y-4 text-left">
                <div>
                  <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Patient Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Ram Kumar"
                    value={patientForm.name}
                    onChange={(e) => {
                      setPatientForm(prev => ({ ...prev, name: e.target.value }));
                      if (formErrors.name) setFormErrors(prev => ({ ...prev, name: '' }));
                    }}
                    className={`w-full bg-slate-50 border rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 ${
                      formErrors.name ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-primary/20'
                    }`}
                  />
                  {formErrors.name && (
                    <span className="text-red-500 text-[10px] flex items-center gap-1 mt-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{formErrors.name}</span>
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Mobile Phone Contact</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3 text-xs font-bold text-slate-400 font-mono">+91</span>
                    <input
                      type="tel"
                      placeholder="95708 XXXXX"
                      value={patientForm.phone}
                      onChange={(e) => {
                        setPatientForm(prev => ({ ...prev, phone: e.target.value }));
                        if (formErrors.phone) setFormErrors(prev => ({ ...prev, phone: '' }));
                      }}
                      className={`w-full bg-slate-50 border rounded-xl pl-[45px] pr-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 ${
                        formErrors.phone ? 'border-red-500 focus:ring-red-100' : 'border-slate-200 focus:ring-primary/20'
                      }`}
                    />
                  </div>
                  {formErrors.phone && (
                    <span className="text-red-500 text-[10px] flex items-center gap-1 mt-1 font-medium">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{formErrors.phone}</span>
                    </span>
                  )}
                </div>

                <div>
                  <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Email Address (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g. contact@patient.com"
                    value={patientForm.email}
                    onChange={(e) => setPatientForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <button
                  id="btn-services-submit-init"
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/95 text-white py-3.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider shadow transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-4 h-4 text-white" />
                  <span>
                    {selectedItem.price === 0 ? 'Claim Free Cashless Registry Pass' : `Proceed to Secure Payment`}
                  </span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. SERVICES CLEARANCE RECEIPT MODAL */}
      <AnimatePresence>
        {checkoutStep === 'receipt' && clearanceReceipt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/70 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="bg-white rounded-[32px] p-6 sm:p-8 max-w-md w-full border border-slate-200 shadow-2xl space-y-6 relative overflow-hidden"
            >
              <div className="text-center space-y-2">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200 animate-pulse">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="font-display font-extrabold text-slate-900 text-xl tracking-tight">
                  Priority Service Clearance Pass
                </h3>
                <p className="text-slate-500 text-xs text-center max-w-sm mx-auto">
                  Show this priority pass at the hospital reception or specific treatment wing to bypass the general accounting desk.
                </p>
              </div>

              {/* Printable Medical Clearance Pass Content */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/60 font-mono text-xs text-slate-700 space-y-3 relative text-left">
                <div className="absolute top-4 right-4 text-emerald-500/10 text-5xl font-sans font-black">✙</div>
                <div className="border-b border-dashed border-slate-300 pb-3 flex justify-between">
                  <span className="font-bold text-slate-900 text-sm">{clearanceReceipt.id}</span>
                  <span className="text-emerald-600 font-extrabold uppercase">PRIORITY ACTIVE</span>
                </div>

                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Allocated Specialty</span>
                  <strong className="text-slate-950 font-bold block truncate max-w-[280px]">{clearanceReceipt.itemName}</strong>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Patient Name</span>
                    <strong className="text-slate-950 font-bold block truncate max-w-[130px]">{clearanceReceipt.patientName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Contact Phone</span>
                    <strong className="text-slate-900 font-mono block">{clearanceReceipt.patientPhone}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Assigned Wing</span>
                    <strong className="text-primary font-bold block leading-relaxed">{clearanceReceipt.location}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Date of Purchase</span>
                    <strong className="text-slate-900 block">{clearanceReceipt.date}</strong>
                  </div>
                </div>

                <div className="border-t border-dashed border-slate-300 pt-3 space-y-2 font-mono">
                  <div className="grid grid-cols-2 gap-4 text-[11px]">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase">Status</span>
                      <strong className="font-bold text-emerald-600 block">PAID & CLEARED</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase">Payment / Transaction ID</span>
                      <strong className="text-slate-800 break-all font-mono leading-none block text-[8.5px] mt-0.5">
                        {clearanceReceipt.paymentMethod} <br />
                        <span className="text-[7.5px] text-slate-450 select-all font-mono block">{clearanceReceipt.txnId}</span>
                      </strong>
                    </div>
                  </div>
                  <div className="flex justify-between items-center bg-slate-100 p-2 rounded-lg font-bold text-slate-800 text-[10.5px]">
                    <span>Settled Charge:</span>
                    <span className="text-primary font-bold">
                      {clearanceReceipt.price === 0 ? 'PM-JAY Cashless' : `₹${clearanceReceipt.price.toLocaleString('en-IN')}`}
                    </span>
                  </div>
                </div>

                <div className="pt-2 text-[9px] text-slate-500 leading-normal border-t border-dotted border-slate-300">
                  ⚠️ Present this screen at the floor desk. Report to {clearanceReceipt.location} for direct clinical check-in.
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col gap-2 pt-1 font-sans">
                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-widest py-3 px-4 rounded-xl transition-all inline-flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download / Print Clearance Pass</span>
                </button>
                <button
                  id="btn-clearance-close"
                  onClick={() => setCheckoutStep('none')}
                  className="w-full bg-primary hover:bg-primary/95 text-white font-bold text-xs uppercase tracking-widest py-3.5 px-4 rounded-xl transition-all shadow text-center cursor-pointer"
                >
                  Close Clearance Pass
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. SECURE GATEWAY PORT MODULE INTEGRATION */}
      {selectedItem && (
        <PaymentGatewayModal
          isOpen={isGatewayOpen}
          onClose={() => setIsGatewayOpen(false)}
          amount={selectedItem.price}
          itemName={selectedItem.title}
          patientDetails={{
            name: patientForm.name || 'Ayushman Patient',
            phone: patientForm.phone || '9570856953',
            email: patientForm.email,
          }}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}
