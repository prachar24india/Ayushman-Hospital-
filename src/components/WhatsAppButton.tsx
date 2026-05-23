import { motion } from 'motion/react';
import { MessageSquareCode, PhoneCall } from 'lucide-react';
import { HOSPITAL_CONTACT_INFO } from '../data';

export default function WhatsAppButton() {
  const handleWhatsAppClick = () => {
    const formattedPhone = HOSPITAL_CONTACT_INFO.whatsappPhone.replace(/\D/g, '');
    const message = encodeURIComponent("Hello Ayushman Hospital Begusarai, I would like to make an inquiry regarding your medical services.");
    window.open(`https://wa.me/${formattedPhone}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      {/* Phone Call Quick Action */}
      <motion.button
        id="btn-quick-call"
        onClick={() => window.open(`tel:${HOSPITAL_CONTACT_INFO.emergencyPhone}`, '_self')}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        transition={{ delay: 0.5 }}
        className="pointer-events-auto flex items-center gap-2 bg-rose-600 text-white rounded-full p-4 shadow-xl hover:bg-rose-700 transition-colors focus:outline-none focus:ring-4 focus:ring-rose-200"
        title="Emergency Hot Call"
      >
        <PhoneCall className="w-6 h-6 animate-pulse" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-medium whitespace-nowrap text-sm">
          Emergency Call
        </span>
      </motion.button>

      {/* WhatsApp Quick Action */}
      <motion.button
        id="btn-whatsapp-float"
        onClick={handleWhatsAppClick}
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3.5 rounded-full shadow-2xl font-medium cursor-pointer transition-colors focus:outline-none focus:ring-4 focus:ring-emerald-200"
      >
        <MessageSquareCode className="w-5 h-5" />
        <span className="text-sm font-semibold tracking-wide">WhatsApp Support</span>
      </motion.button>
    </div>
  );
}
