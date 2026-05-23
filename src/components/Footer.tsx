import { HeartPulse, Mail, Phone, MapPin, ExternalLink, ShieldCheck, Heart, ArrowUp } from 'lucide-react';
import { HOSPITAL_CONTACT_INFO } from '../data';
import Logo from './Logo';

interface FooterProps {
  onPageChange: (page: string) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home Entrance', page: 'home' },
    { label: 'About History & Mission', page: 'about' },
    { label: 'Clinical Departments', page: 'departments' },
    { label: 'Experienced Doctors Board', page: 'doctors' },
    { label: 'Hospital Services', page: 'services' },
    { label: 'Hospital Album / Gallery', page: 'gallery' },
    { label: 'Book Appointment Now', page: 'appointment' },
    { label: 'Reach or Contact Us', page: 'contact' },
  ];

  const handleLinkClick = (pageId: string) => {
    onPageChange(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Col 1: About Brand card */}
        <div className="space-y-4">
          <div className="flex items-center">
            <Logo className="h-10 sm:h-12 w-auto" variant="dark" />
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Leading the healthcare revolution in Begusarai. Empowering lives through highly modern equipment, elite critical support units, top-credentialed physicians, and compassionate care.
          </p>
          <div className="flex items-center gap-3 pt-2">
            {/* Social media links */}
            {['Facebook', 'Twitter', 'YouTube', 'LinkedIn'].map((med) => (
              <a
                key={med}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all text-xs"
                title={`Follow us on ${med}`}
              >
                {med[0]}
              </a>
            ))}
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div>
          <h4 className="translate-y-[-2px] mb-6 font-display font-bold text-white text-base border-l-4 border-accent pl-3">
            Quick Navigation
          </h4>
          <ul className="grid grid-cols-1 gap-2.5 text-sm">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <button
                  id={`footer-nav-${link.page}`}
                  onClick={() => handleLinkClick(link.page)}
                  className="flex items-center gap-1.5 hover:text-white hover:translate-x-1 duration-200 text-slate-400 cursor-pointer"
                >
                  <ExternalLink className="w-3 h-3 text-accent" />
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Contact details & Helplines */}
        <div>
          <h4 className="translate-y-[-2px] mb-6 font-display font-bold text-white text-base border-l-4 border-accent pl-3">
            Hospital Contact
          </h4>
          <ul className="space-y-4 text-sm text-slate-400">
            <li className="flex gap-3">
              <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <span>{HOSPITAL_CONTACT_INFO.address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <a href={`tel:${HOSPITAL_CONTACT_INFO.emergencyPhone}`} className="text-white hover:text-accent font-bold">
                  Emergency: {HOSPITAL_CONTACT_INFO.emergencyPhone}
                </a>
                <a href={`tel:${HOSPITAL_CONTACT_INFO.generalPhone}`} className="hover:text-accent">
                  Reception: {HOSPITAL_CONTACT_INFO.generalPhone}
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <a href={`mailto:${HOSPITAL_CONTACT_INFO.email}`} className="hover:text-white break-all">
                  {HOSPITAL_CONTACT_INFO.email}
                </a>
                <a href={`mailto:${HOSPITAL_CONTACT_INFO.appointmentEmail}`} className="hover:text-white text-xs text-slate-500 break-all">
                  {HOSPITAL_CONTACT_INFO.appointmentEmail}
                </a>
              </div>
            </li>
          </ul>
        </div>

        {/* Col 4: Accreditations / Assurances */}
        <div className="space-y-5">
          <h4 className="translate-y-[-2px] mb-2 font-display font-bold text-white text-base border-l-4 border-accent pl-3">
            Quality Assurance
          </h4>
          <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50">
            <div className="flex items-center gap-2.5 text-white mb-2 font-semibold text-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Fully Validated Facility</span>
            </div>
            <p className="text-xs text-slate-400 leading-snug">
              Certified compliant with state healthcare protocols, featuring NABL standard clinical labs and ISO certified sterilization protocols to guarantee minimal risk of infection.
            </p>
          </div>
          <button
            onClick={scrollToTop}
            className="w-full flex items-center justify-center gap-2 text-xs font-bold uppercase bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 py-3 px-4 rounded-lg transform active:scale-95 transition-all"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Scroll To Top</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div>
          © {currentYear} <strong>{HOSPITAL_CONTACT_INFO.name}</strong>. All rights reserved. Registered under Medical Board of Bihar.
        </div>
        <div className="flex items-center gap-1">
          <span>Made with care for Begusarai</span>
          <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
          <span>and surrounding districts</span>
        </div>
      </div>
    </footer>
  );
}
