import { useState, useTransition } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Departments from './components/Departments';
import Doctors from './components/Doctors';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Appointment from './components/Appointment';
import EmergencyCare from './components/EmergencyCare';
import Contact from './components/Contact';
import WhatsAppButton from './components/WhatsAppButton';
import Pharmacy from './components/Pharmacy';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedDeptId, setSelectedDeptId] = useState<string>('');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');
  const [isPending, startTransition] = useTransition();

  const handlePageChange = (pageId: string) => {
    // Standard transition to allow React to schedule rendering smoothly
    startTransition(() => {
      setCurrentPage(pageId);
    });
  };

  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            onPageChange={handlePageChange} 
            setSelectedDoctorId={setSelectedDoctorId} 
          />
        );
      case 'about':
        return (
          <About 
            onPageChange={handlePageChange} 
            setSelectedDoctorId={setSelectedDoctorId} 
          />
        );
      case 'departments':
        return (
          <Departments 
            onPageChange={handlePageChange}
            setSelectedDeptId={setSelectedDeptId} 
          />
        );
      case 'doctors':
        return (
          <Doctors 
            onPageChange={handlePageChange} 
            setSelectedDoctorId={setSelectedDoctorId} 
          />
        );
      case 'pharmacy':
        return <Pharmacy />;
      case 'services':
        return (
          <Services 
            onPageChange={handlePageChange} 
            setSelectedDeptId={setSelectedDeptId} 
          />
        );
      case 'gallery':
        return <Gallery />;
      case 'appointment':
        return (
          <Appointment 
            onPageChange={handlePageChange}
            selectedDeptId={selectedDeptId}
            selectedDoctorId={selectedDoctorId}
            setSelectedDeptId={setSelectedDeptId}
            setSelectedDoctorId={setSelectedDoctorId}
          />
        );
      case 'emergency-care':
        return <EmergencyCare />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <Home 
            onPageChange={handlePageChange} 
            setSelectedDoctorId={setSelectedDoctorId} 
          />
        );
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col justify-between overflow-x-hidden antialiased bg-slate-50 relative">
      <div>
        {/* Dynamic Frosted Navbar Header */}
        <Header currentPage={currentPage} onPageChange={handlePageChange} />

        {/* Global Transition Loading Banner */}
        {isPending && (
          <div className="fixed top-0 left-0 w-full h-[3px] bg-gradient-to-r from-cyan-400 via-teal-500 to-blue-600 z-50 animate-pulse" />
        )}

        {/* Dynamic Route views with smooth transitions */}
        <main className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              {renderPageContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Floating Immediate Action Triggers (Emergency dial + WhatsApp Support) */}
      <WhatsAppButton />

      {/* Premium responsive business Footer */}
      <Footer onPageChange={handlePageChange} />
    </div>
  );
}
