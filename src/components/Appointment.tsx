import { useState, useEffect, useMemo, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  CheckCircle, 
  ChevronRight, 
  AlertCircle, 
  FileText, 
  Phone, 
  User, 
  Activity, 
  Sparkles, 
  Download,
  CalendarCheck,
  CreditCard,
  Lock,
  Wallet,
  QrCode
} from 'lucide-react';
import { DEPARTMENTS_DATA, DOCTORS_DATA, HOSPITAL_CONTACT_INFO } from '../data';
import { AppointmentInput } from '../types';
import PaymentGatewayModal from './PaymentGatewayModal';

interface AppointmentProps {
  onPageChange: (page: string) => void;
  selectedDeptId: string;
  selectedDoctorId: string;
  setSelectedDeptId: (id: string) => void;
  setSelectedDoctorId: (id: string) => void;
}

export default function Appointment({
  onPageChange,
  selectedDeptId,
  selectedDoctorId,
  setSelectedDeptId,
  setSelectedDoctorId,
}: AppointmentProps) {
  const [form, setForm] = useState<AppointmentInput>({
    patientName: '',
    patientAge: '',
    patientGender: '',
    patientPhone: '',
    patientEmail: '',
    departmentId: '',
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    symptoms: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentPolicy, setPaymentPolicy] = useState<'online' | 'counter'>('online');
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [receiptData, setReceiptData] = useState<{
    id: string;
    cabin: string;
    summary: AppointmentInput;
    payment?: {
      method: string;
      transactionId: string;
      amount: number;
      status: string;
    };
  } | null>(null);

  // Calculate consult fee based on Selected Doctor id
  const consultationFee = useMemo(() => {
    if (form.doctorId === 'doc-hira') return 500;
    if (form.doctorId === 'doc-bharti') return 600;
    return 450;
  }, [form.doctorId]);

  const currentDoctorObj = useMemo(() => {
    return DOCTORS_DATA.find(d => d.id === form.doctorId);
  }, [form.doctorId]);

  // Sync prop selectedDeptId / selectedDoctorId with form state
  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      departmentId: selectedDeptId || prev.departmentId,
      doctorId: selectedDoctorId || prev.doctorId,
    }));
  }, [selectedDeptId, selectedDoctorId]);

  // Dynamically filter doctors board based on selected department id in form
  const availableDoctors = useMemo(() => {
    if (!form.departmentId) return DOCTORS_DATA;
    const dept = DEPARTMENTS_DATA.find((d) => d.id === form.departmentId);
    if (!dept) return DOCTORS_DATA;
    return DOCTORS_DATA.filter((doc) => dept.doctors.includes(doc.id));
  }, [form.departmentId]);

  // Adjust doctor choice if department changes and selected doctor is no longer in that department
  useEffect(() => {
    if (form.departmentId && form.doctorId) {
      const isDocValid = availableDoctors.some((d) => d.id === form.doctorId);
      if (!isDocValid) {
        setForm((prev) => ({ ...prev, doctorId: '' }));
      }
    }
  }, [form.departmentId, availableDoctors]);

  const handleGenderSelect = (gender: string) => {
    setForm((prev) => ({ ...prev, patientGender: gender }));
    setErrors((prev) => ({ ...prev, patientGender: '' }));
  };

  const handleTimeSelect = (timeSlot: string) => {
    setForm((prev) => ({ ...prev, appointmentTime: timeSlot }));
    setErrors((prev) => ({ ...prev, appointmentTime: '' }));
  };

  const timeSlots = [
    '09:30 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '01:30 PM', '02:30 PM',
    '03:45 PM', '05:00 PM'
  ];

  // Prevent selecting past dates
  const minDateString = useMemo(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const validate = () => {
    let tmp: { [key: string]: string } = {};
    if (!form.patientName.trim()) tmp.patientName = 'Patient full name is required.';
    if (!form.patientAge.trim() || isNaN(Number(form.patientAge)) || Number(form.patientAge) <= 0) {
      tmp.patientAge = 'Please input a valid age.';
    }
    if (!form.patientGender) tmp.patientGender = 'Please choose a gender.';
    
    // Simple phone verification (10 digits)
    const rawPhone = form.patientPhone.replace(/\D/g, '');
    if (rawPhone.length < 10) {
      tmp.patientPhone = 'Input standard 10-digit mobile number starting with 6-9.';
    }
    
    if (!form.departmentId) tmp.departmentId = 'Department selection is required.';
    if (!form.doctorId) tmp.doctorId = 'Please select a consultant doctor.';
    if (!form.appointmentDate) tmp.appointmentDate = 'Please select appointment date.';
    if (!form.appointmentTime) tmp.appointmentTime = 'Please select consultation slot.';

    setErrors(tmp);
    return Object.keys(tmp).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (paymentPolicy === 'online') {
      setIsPaymentOpen(true);
    } else {
      completeReservation('At Counter (Physical Cash/POS)', 'PNDG-' + Math.floor(100000 + Math.random() * 900000), false);
    }
  };

  const completeReservation = (payMethod: string, txId: string, isPaid: boolean) => {
    setIsSubmitting(true);

    // Simulate server side persistence timing
    setTimeout(() => {
      const mockId = 'AYUSH-' + Math.floor(100000 + Math.random() * 900000);
      const randomCabin = 'Cabin ' + Math.floor(101 + Math.random() * 120);

      setReceiptData({
        id: mockId,
        cabin: randomCabin,
        summary: { ...form },
        payment: {
          method: payMethod,
          transactionId: txId,
          amount: consultationFee,
          status: isPaid ? 'PAID ONLINE (SETTLED)' : 'UNPAID (PAY AT COUNTER)'
        }
      });

      setIsSubmitting(false);

      // Clean global triggers
      setSelectedDeptId('');
      setSelectedDoctorId('');
      setForm({
        patientName: '',
        patientAge: '',
        patientGender: '',
        patientPhone: '',
        patientEmail: '',
        departmentId: '',
        doctorId: '',
        appointmentDate: '',
        appointmentTime: '',
        symptoms: '',
      });
    }, 1500);
  };

  const currentDoctor = DOCTORS_DATA.find((d) => d.id === form.doctorId || d.id === receiptData?.summary.doctorId);
  const currentDept = DEPARTMENTS_DATA.find((d) => d.id === form.departmentId || d.id === receiptData?.summary.departmentId);

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.15),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-4">
          <span className="text-accent uppercase font-extrabold tracking-widest text-xs">
            OPD Appointment Desk
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white leading-tight">
            Schedule a Consultation
          </h1>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            Book an automated consultation ticket under premium specialist doctors with direct mobile notifications summary.
          </p>
        </div>
      </section>

      {/* Main Grid: Info + Booking Form */}
      <section className="py-16 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Visual assistance panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-5">
              <h3 className="font-display font-bold text-slate-900 text-lg border-b border-slate-100 pb-3">
                Appointment Guidelines
              </h3>

              <div className="space-y-4">
                {[
                  { title: 'Zero Queue Digitization', desc: 'Present your reservation SMS or PDF receipt at reception Wing A to bypass general check queues.' },
                  { title: '1-hour Prompt Slot', desc: 'Consultation starts within 1 hour of the designated slot. Please check in 15 mins prior.' },
                  { title: 'NABL Diagnostic Interlink', desc: 'Any laboratory blood screenings prescribed by consultants will be processed under ISO protocols.' },
                ].map((pt, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-cyan-100 text-cyan-600 shrink-0 flex items-center justify-center mt-0.5">
                      <span className="text-xs font-bold">{i + 1}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs">{pt.title}</h4>
                      <p className="text-slate-500 text-[11px] leading-relaxed mt-0.5">{pt.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Need instant help desk details */}
            <div className="bg-gradient-to-tr from-slate-900 to-slate-950 p-6 rounded-3xl text-white space-y-4 border border-slate-800 shadow-lg">
              <div className="flex items-center gap-2 text-rose-400">
                <Activity className="w-4 h-4" />
                <span className="font-bold uppercase text-[10px] tracking-wider">Help Desk Support</span>
              </div>
              <h4 className="font-display font-bold text-sm">Need Help Scheduling slots?</h4>
              <p className="text-slate-400 text-xs">
                Directly dial our support operators or chat with medical assistants over WhatsApp to schedule slots in 30 seconds.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <a 
                  href={`tel:${HOSPITAL_CONTACT_INFO.generalPhone}`} 
                  className="bg-slate-800 text-center font-bold text-xs py-3 px-4 rounded-xl block hover:bg-slate-705 transition-colors"
                >
                  Call: {HOSPITAL_CONTACT_INFO.generalPhone}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form Container */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm">
              <div className="mb-8">
                <h3 className="font-display font-black text-slate-900 text-xl sm:text-2xl tracking-tight mb-1">
                  Patient Registration Form
                </h3>
                <p className="text-slate-400 text-xs">
                  Provide correct clinical parameters. Any details filled are processed under HIPAA privacy rules.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Step 1: Patient details */}
                <div className="space-y-4">
                  <span className="text-[10px] font-black uppercase text-primary tracking-widest block border-b border-slate-100 pb-2">
                    1. Patient Personal Parameters
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Patient Name */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Patient Full Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Ram Prasad Roy"
                        value={form.patientName}
                        onChange={(e) => {
                          setForm(prev => ({ ...prev, patientName: e.target.value }));
                          setErrors(prev => ({ ...prev, patientName: '' }));
                        }}
                        className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                          errors.patientName ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-primary/20'
                        }`}
                      />
                      {errors.patientName && (
                        <p className="text-red-500 text-[11px] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.patientName}</span>
                        </p>
                      )}
                    </div>

                    {/* Patient Age */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Age (In Years)</label>
                      <input
                        type="number"
                        placeholder="e.g. 45"
                        value={form.patientAge}
                        onChange={(e) => {
                          setForm(prev => ({ ...prev, patientAge: e.target.value }));
                          setErrors(prev => ({ ...prev, patientAge: '' }));
                        }}
                        className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                          errors.patientAge ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-primary/20'
                        }`}
                      />
                      {errors.patientAge && (
                        <p className="text-red-500 text-[11px] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.patientAge}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Gender select and contact details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Gender select chips */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-2.5 uppercase">Gender</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['Male', 'Female', 'Other'].map((g) => {
                          const isSel = form.patientGender === g;
                          return (
                            <button
                              id={`btn-form-gender-${g.toLowerCase()}`}
                              key={g}
                              type="button"
                              onClick={() => handleGenderSelect(g)}
                              className={`py-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                isSel
                                  ? 'bg-primary border-primary text-white shadow'
                                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              {g}
                            </button>
                          );
                        })}
                      </div>
                      {errors.patientGender && (
                        <p className="text-red-500 text-[11px] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.patientGender}</span>
                        </p>
                      )}
                    </div>

                    {/* Patient Phone */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Mobile Phone Contact</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-3.5 text-xs font-bold text-slate-400 font-mono">+91 </span>
                        <input
                          type="tel"
                          placeholder="95708 XXXXX"
                          value={form.patientPhone}
                          onChange={(e) => {
                            setForm(prev => ({ ...prev, patientPhone: e.target.value }));
                            setErrors(prev => ({ ...prev, patientPhone: '' }));
                          }}
                          className={`w-full bg-slate-50 border rounded-xl pl-[45px] pr-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                            errors.patientPhone ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-primary/20'
                          }`}
                        />
                      </div>
                      {errors.patientPhone && (
                        <p className="text-red-500 text-[11px] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.patientPhone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Patient Email */}
                  <div>
                    <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. contact@patient.com"
                      value={form.patientEmail}
                      onChange={(e) => setForm(prev => ({ ...prev, patientEmail: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                {/* Step 2: Department and Doctor */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <span className="text-[10px] font-black uppercase text-primary tracking-widest block border-b border-slate-100 pb-2">
                    2. Select Department & Specialist
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Department Dropdown */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Clinical Specialty Department</label>
                      <select
                        value={form.departmentId}
                        onChange={(e) => {
                          setForm(prev => ({ ...prev, departmentId: e.target.value }));
                          setErrors(prev => ({ ...prev, departmentId: '' }));
                        }}
                        className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                          errors.departmentId ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-primary/20'
                        }`}
                      >
                        <option value="">-- Choose Speciality --</option>
                        {DEPARTMENTS_DATA.map((dep) => (
                          <option key={dep.id} value={dep.id}>{dep.name}</option>
                        ))}
                      </select>
                      {errors.departmentId && (
                        <p className="text-red-500 text-[11px] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.departmentId}</span>
                        </p>
                      )}
                    </div>

                    {/* Doctor Dropdown */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Specific Consultant Doctor</label>
                      <select
                        value={form.doctorId}
                        onChange={(e) => {
                          setForm(prev => ({ ...prev, doctorId: e.target.value }));
                          setErrors(prev => ({ ...prev, doctorId: '' }));
                        }}
                        className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                          errors.doctorId ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-primary/20'
                        }`}
                        disabled={!form.departmentId}
                      >
                        <option value="">-- Select Specialist --</option>
                        {availableDoctors.map((doc) => (
                          <option key={doc.id} value={doc.id}>
                            {doc.name} ({doc.specialization} - {doc.experience})
                          </option>
                        ))}
                      </select>
                      {!form.departmentId && (
                        <p className="text-slate-400 text-[10px] mt-1 font-medium">Please choose clinical department first.</p>
                      )}
                      {errors.doctorId && (
                        <p className="text-red-500 text-[11px] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.doctorId}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Step 3: Date and Time slots selection */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <span className="text-[10px] font-black uppercase text-primary tracking-widest block border-b border-slate-100 pb-2">
                    3. Reservation Date & Timing Hour
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Date Selector */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Appointment Date</label>
                      <input
                        type="date"
                        min={minDateString}
                        value={form.appointmentDate}
                        onChange={(e) => {
                          setForm(prev => ({ ...prev, appointmentDate: e.target.value }));
                          setErrors(prev => ({ ...prev, appointmentDate: '' }));
                        }}
                        className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                          errors.appointmentDate ? 'border-red-500 focus:ring-red-200' : 'border-slate-200 focus:ring-primary/20'
                        }`}
                      />
                      {errors.appointmentDate && (
                        <p className="text-red-500 text-[11px] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.appointmentDate}</span>
                        </p>
                      )}
                    </div>

                    {/* Time slots grid */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-2.5 uppercase">Prefer Timing Session Slot</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {timeSlots.map((ts) => {
                          const isSel = form.appointmentTime === ts;
                          return (
                            <button
                              id={`btn-form-slots-${ts.replace(/\s+/g, '-').toLowerCase()}`}
                              key={ts}
                              type="button"
                              onClick={() => handleTimeSelect(ts)}
                              className={`py-2 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                                isSel
                                  ? 'bg-secondary border-secondary text-white shadow shadow-teal-500/10'
                                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              {ts}
                            </button>
                          );
                        })}
                      </div>
                      {errors.appointmentTime && (
                        <p className="text-red-500 text-[11px] mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.appointmentTime}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Symptoms description textbox */}
                <div>
                  <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Brief Medical History / Symptoms Description (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe what symptoms you are facing or diagnostic reasons..."
                    value={form.symptoms}
                    onChange={(e) => setForm(prev => ({ ...prev, symptoms: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  ></textarea>
                </div>

                {/* Step 4: Secure Billing & OPD Checkin Policy */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <span className="text-[10px] font-black uppercase text-primary tracking-widest block border-b border-slate-100 pb-2">
                    4. Secure OPD Registry Checkout
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Pay Online */}
                    <div 
                      onClick={() => setPaymentPolicy('online')}
                      className={`rounded-2xl p-4 border-2 cursor-pointer transition-all relative overflow-hidden text-left ${
                        paymentPolicy === 'online'
                          ? 'border-primary bg-blue-50/40 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      {paymentPolicy === 'online' && (
                        <div className="absolute top-0 right-0 bg-primary text-white text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-bl-lg">
                          Recommended
                        </div>
                      )}
                      <div className="flex gap-3">
                        <CreditCard className={`w-5 h-5 shrink-0 mt-0.5 ${paymentPolicy === 'online' ? 'text-primary' : 'text-slate-400'}`} />
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                            <span>Pay Securely Online</span>
                          </h4>
                          <p className="text-[10px] text-slate-500 leading-normal mt-1">
                            Instant priority desk QR pass. Zero general billing wait queues.
                          </p>
                          <div className="mt-2 text-primary font-bold text-xs flex items-baseline gap-1 font-display">
                            <span>₹{consultationFee}</span>
                            <span className="text-[8px] text-slate-400 font-medium font-sans animate-pulse">consultation due</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Pay at Counter */}
                    <div 
                      onClick={() => setPaymentPolicy('counter')}
                      className={`rounded-2xl p-4 border-2 cursor-pointer transition-all relative overflow-hidden text-left ${
                        paymentPolicy === 'counter'
                          ? 'border-slate-700 bg-slate-50/40 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="flex gap-3">
                        <Wallet className={`w-5 h-5 shrink-0 mt-0.5 ${paymentPolicy === 'counter' ? 'text-slate-800' : 'text-slate-400'}`} />
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs">Pay at Registration Counter</h4>
                          <p className="text-[10px] text-slate-500 leading-normal mt-1">
                            Requires physical registration waiting lines & manual POS / cash clearance.
                          </p>
                          <div className="mt-2 text-slate-600 font-bold text-xs flex items-baseline gap-1 font-display">
                            <span>₹{consultationFee}</span>
                            <span className="text-[8px] text-slate-400 font-medium font-sans">due at desk</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submission CTA */}
                <div className="pt-4 mt-2">
                  <button
                    id="btn-form-booking-submit"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-4 rounded-xl text-xs sm:text-sm shadow-md transition-all uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"></span>
                        <span>Confirming reservation...</span>
                      </span>
                    ) : (
                      <>
                        <CalendarCheck className="w-4 h-4" />
                        <span>{paymentPolicy === 'online' ? `Secure Check-Out & Pay ₹${consultationFee}` : 'Confirm and Reserve Ticket'}</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </section>

      {/* SUCCESS RECEIPT OVERLAY MODAL */}
      <AnimatePresence>
        {receiptData && (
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
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-slate-200 shadow-2xl space-y-6 relative overflow-hidden"
            >
              <div className="text-center space-y-2">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-display font-extrabold text-slate-900 text-xl sm:text-2xl tracking-tight">
                  Consultation Slip Received
                </h3>
                <p className="text-slate-500 text-xs text-center max-w-sm mx-auto">
                  A verification confirmation has been processed. Print or carry this reservation ticket to Wing A desk on arrival.
                </p>
              </div>

              {/* Printable Medical Receipt Content */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/60 font-mono text-xs text-slate-700 space-y-3 relative">
                <div className="absolute top-4 right-4 text-slate-300/15 text-5xl font-sans">✙</div>
                <div className="border-b border-dashed border-slate-300 pb-3 flex justify-between">
                  <span className="font-bold text-slate-900 text-sm">Receipt #{receiptData.id}</span>
                  <span className="text-slate-400">OFFICIAL DESK REGISTRY</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Patient Name</span>
                    <strong className="text-slate-950 font-bold block truncate max-w-[150px]">{receiptData.summary.patientName}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Age / Gender</span>
                    <strong className="text-slate-950 font-bold block">{receiptData.summary.patientAge} Yrs • {receiptData.summary.patientGender}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Designated Doctor</span>
                    <strong className="text-slate-950 font-bold block">{currentDoctor?.name}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Department Center</span>
                    <strong className="text-slate-950 font-bold block">{currentDept?.name}</strong>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Assigned Cabin</span>
                    <strong className="text-secondary font-bold block">{receiptData.cabin}</strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase">Designated Time Session</span>
                    <strong className="text-slate-950 font-bold block">{receiptData.summary.appointmentDate} at {receiptData.summary.appointmentTime}</strong>
                  </div>
                </div>

                {receiptData.payment && (
                  <div className="border-t border-b border-dashed border-slate-300 py-3 my-2 space-y-2 font-mono">
                    <div className="grid grid-cols-2 gap-4 text-[11px]">
                      <div>
                        <span className="text-slate-400 block text-[10px] uppercase">Payment Status</span>
                        <strong className={`font-bold block ${receiptData.payment.status.includes('PAID') ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {receiptData.payment.status}
                        </strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px] uppercase">Method / Txn ID</span>
                        <strong className="text-slate-800 break-all font-mono leading-none block mt-0.5 text-[9px]">
                          {receiptData.payment.method} <br />
                          <span className="text-[8px] text-slate-400 select-all">{receiptData.payment.transactionId}</span>
                        </strong>
                      </div>
                    </div>
                    <div className="flex justify-between items-center bg-slate-100 p-2 rounded-lg font-bold text-slate-800 text-[10px]">
                      <span>Amount Mapped:</span>
                      <span className="text-primary font-bold">₹{receiptData.payment.amount}</span>
                    </div>
                  </div>
                )}

                <div className="pt-2 text-[10px] text-slate-500 leading-normal">
                  * Note: Please present this screen at reception to confirm biometric entry. A copy has been delivered to your cellphone {receiptData.summary.patientPhone}.
                </div>
              </div>

              {/* Modal CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="grow bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-widest py-3.5 px-4 rounded-xl transition-all inline-flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download / Print</span>
                </button>
                <button
                  id="btn-receipt-complete-close"
                  onClick={() => setReceiptData(null)}
                  className="grow bg-primary hover:bg-primary/95 text-white font-bold text-xs uppercase tracking-widest py-3.5 px-4 rounded-xl transition-all shadow text-center cursor-pointer"
                >
                  Close Receipt Screen
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Payment Gateway Modal Mount */}
      <PaymentGatewayModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        amount={consultationFee}
        itemName={`OPD Registration: Dr. ${currentDoctorObj?.name || 'Ayushman Specialist'}`}
        patientDetails={{
          name: form.patientName || 'Ayushman Patient',
          phone: form.patientPhone || '9570856953',
          email: form.patientEmail,
        }}
        onPaymentSuccess={(txId, method) => {
          setIsPaymentOpen(false);
          completeReservation(method, txId, true);
        }}
      />
    </div>
  );
}
