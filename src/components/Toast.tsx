import React from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface ToastProps {
  message: string;
  type?: 'success' | 'info' | 'error';
  isVisible: boolean;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, type = 'success', isVisible, onClose }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 bg-[#171717] text-[#F5F5F5] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] border border-white/15 backdrop-blur-md max-w-md"
        >
          {type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />}
          {type === 'info' && <Info className="w-5 h-5 text-stone-300 shrink-0" />}
          {type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />}
          <span className="text-sm font-light text-stone-200">{message}</span>
          <button
            onClick={onClose}
            className="p-1 text-stone-400 hover:text-white transition-colors ml-auto rounded-lg cursor-pointer"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
