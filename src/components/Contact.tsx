import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  CheckCircle, 
  Send,
  MessageSquare,
  Building
} from 'lucide-react';
import { HOSPITAL_CONTACT_INFO } from '../data';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'Consulting Slot',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      alert("Please provide at least your Name and Phone Number.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitted(true);
      setIsSubmitting(false);
      setForm({
        name: '',
        phone: '',
        email: '',
        subject: 'Consulting Slot',
        message: '',
      });
    }, 1200);
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.15),transparent)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center space-y-4">
          <span className="text-accent uppercase font-extrabold tracking-widest text-xs">
            Reach Us Instantly
          </span>
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white leading-tight">
            Contact Ayushman Hospital
          </h1>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            Got an inquiry regarding cashless TPA, surgical slots, diagnostic pricing or career openings? Connect with our administration desk.
          </p>
        </div>
      </section>

      {/* Main Grid: Info + Form */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Contact Info Parameters */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-secondary font-extrabold uppercase tracking-widest text-xs">Connect Options</span>
              <h2 className="font-display font-extrabold text-3xl text-slate-900">Hospital Desk Helpline</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                Ayushman Hospital Begusarai is committed to quick communications feedback. Dial our administrative lines for fast counseling.
              </p>
            </div>

            <div className="space-y-6">
              {/* Address card */}
              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 border border-cyan-100">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Physical Address</span>
                  <p className="text-slate-800 text-sm font-semibold leading-relaxed">
                    {HOSPITAL_CONTACT_INFO.address}
                  </p>
                  <p className="text-[11px] text-primary font-medium">Located strategically on central NH-31 near Flyover</p>
                </div>
              </div>

              {/* Phones card */}
              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 border border-cyan-100">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Helpline Numbers</span>
                  <div className="space-y-1">
                    <a href={`tel:${HOSPITAL_CONTACT_INFO.emergencyPhone}`} className="text-red-650 hover:text-red-700 font-mono text-sm font-black block">
                      Emergency ICU: {HOSPITAL_CONTACT_INFO.emergencyPhone}
                    </a>
                    <a href={`tel:${HOSPITAL_CONTACT_INFO.ambulancePhone}`} className="text-slate-800 hover:text-cyan-600 font-mono text-xs font-bold block">
                      Ambulance Fleet: {HOSPITAL_CONTACT_INFO.ambulancePhone}
                    </a>
                    <a href={`tel:${HOSPITAL_CONTACT_INFO.generalPhone}`} className="text-slate-500 hover:text-cyan-600 font-mono text-xs block">
                      Reception Desk: {HOSPITAL_CONTACT_INFO.generalPhone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Emails card */}
              <div className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 border border-cyan-100">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Email Inboxes</span>
                  <div className="space-y-1 text-slate-800 text-xs sm:text-sm font-semibold break-all">
                    <a href={`mailto:${HOSPITAL_CONTACT_INFO.email}`} className="hover:text-primary block">
                      {HOSPITAL_CONTACT_INFO.email}
                    </a>
                    <a href={`mailto:${HOSPITAL_CONTACT_INFO.appointmentEmail}`} className="hover:text-primary block text-slate-500 font-medium text-xs">
                      {HOSPITAL_CONTACT_INFO.appointmentEmail}
                    </a>
                  </div>
                </div>
              </div>

              {/* Working hours card */}
              <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-850 text-cyan-400 flex items-center justify-center shrink-0 border border-slate-800">
                  <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Working Support Hours</span>
                  <p className="text-slate-200 text-xs sm:text-sm font-semibold">
                    {HOSPITAL_CONTACT_INFO.workingHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-150 shadow-sm">
            <div className="mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-primary" />
              <h3 className="font-display font-black text-slate-900 text-xl tracking-tight">
                Send Admin Message
              </h3>
            </div>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Full Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Anand Kishor"
                        required
                        value={form.name}
                        onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 text-slate-800"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="e.g. +91 95708 56953"
                        required
                        value={form.phone}
                        onChange={(e) => setForm(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 text-slate-800"
                      />
                    </div>
                  </div>

                  {/* Email & Subject category */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Email (Optional)</label>
                      <input
                        type="email"
                        placeholder="e.g. anand@mailbox.com"
                        value={form.email}
                        onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 text-slate-800"
                      />
                    </div>

                    {/* Subject Category */}
                    <div>
                      <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Enquiry Subject</label>
                      <select
                        value={form.subject}
                        onChange={(e) => setForm(prev => ({ ...prev, subject: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 text-slate-800"
                      >
                        <option value="Consulting Slot">Consulting Slot request</option>
                        <option value="Insurance/TPA">Cashless TPA Insurance</option>
                        <option value="Ambulance Dispatch">Emergency Oxygen Ambulance</option>
                        <option value="Career">Employment / Career opening</option>
                        <option value="General feedback">Institutional Feedback</option>
                      </select>
                    </div>
                  </div>

                  {/* Message body */}
                  <div>
                    <label className="block text-slate-700 text-xs font-bold mb-1.5 uppercase">Deep description of your Inquiry</label>
                    <textarea
                      rows={4}
                      placeholder="Share details regarding your diagnosis, queries, or dates..."
                      required
                      value={form.message}
                      onChange={(e) => setForm(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 text-slate-800"
                    ></textarea>
                  </div>

                  <button
                    id="btn-contact-form-submit"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary/95 text-white font-bold py-4 rounded-xl text-xs sm:text-sm shadowtransition-all flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"></span>
                        <span>Dispatching enquiry message...</span>
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Dispatch Message</span>
                      </>
                    )}
                  </button>

                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100 text-center space-y-4 py-10"
                >
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-emerald-950 text-lg">Inquiry Successfully Dispatched!</h4>
                    <p className="text-emerald-800 text-xs mt-1 leading-relaxed">
                      Thank you. Your message has been routed to our communication desk. A public relations officer will dial/contact you within 24 hours.
                    </p>
                  </div>
                  <button
                    id="btn-contact-form-reset"
                    onClick={() => setIsSubmitted(false)}
                    className="bg-white hover:bg-slate-50 text-emerald-950 text-xs font-semibold py-2 px-4 rounded-lg shadow-sm border border-emerald-200"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Google Maps full scale layout */}
      <section className="w-full h-[450px] border-t border-slate-200">
        <iframe
          title="Ayushman Hospital Begusarai Google Map Full Screen Location"
          src={HOSPITAL_CONTACT_INFO.gmapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}
