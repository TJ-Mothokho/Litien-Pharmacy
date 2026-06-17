import { useState, useEffect } from 'react';
import { Phone, MessageCircle, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FloatingActionsProps {
  config: any;
}

export function FloatingActions({ config }: FloatingActionsProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Mobile Call Button */}
      <div className="fixed bottom-20 right-4 md:hidden z-40">
        <motion.a
          href={`tel:${config.business.phone}`}
          className="flex items-center justify-center w-14 h-14 bg-[var(--pharmacy-dark-blue)] text-white rounded-full shadow-2xl hover:scale-110 transition-transform"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Phone className="w-6 h-6" />
        </motion.a>
      </div>

      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-4 right-4 z-40">
        <motion.a
          href={`https://wa.me/${config.business.whatsapp.replace(/\s+/g, '')}?text=Hi, I would like to inquire about...`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center space-x-2 bg-[var(--pharmacy-light-blue)] text-white rounded-full shadow-2xl hover:shadow-3xl transition-all px-5 py-4 group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
          <span className="hidden sm:inline font-semibold">WhatsApp</span>
        </motion.a>
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-36 right-4 md:bottom-24 z-40 flex items-center justify-center w-12 h-12 bg-gray-700 text-white rounded-full shadow-xl hover:bg-gray-600 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
