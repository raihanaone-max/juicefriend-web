import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function OrderModal({ isOpen, onClose, onConfirm }: OrderModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="bg-white rounded-2xl p-8 max-w-sm w-full relative shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-800"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#25D366]/20 rounded-full flex items-center justify-center mx-auto mb-4 text-[#25D366]">
                <span className="material-symbols-outlined text-4xl">chat</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Pesan Sekarang</h3>
              <p className="text-gray-600 mb-6">Kamu akan diarahkan ke WhatsApp untuk melakukan pemesanan langsung dengan admin kami.</p>
              <button 
                onClick={onConfirm}
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-3 px-6 rounded-full transition-colors flex items-center justify-center gap-2"
              >
                Lanjutkan ke WhatsApp
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
