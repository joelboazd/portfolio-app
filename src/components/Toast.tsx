'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  visible: boolean;
  message: string;
  onClose: () => void;
}

export function Toast({ visible, message, onClose }: ToastProps) {
  return (
    <div className="no-print pointer-events-none fixed right-4 bottom-4 z-[1060] p-1">
      <AnimatePresence>
        {visible && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-3 rounded-xl border border-sky-400/30 bg-[#121826]/95 px-4 py-3 text-sm text-[#f3f6fc] shadow-2xl backdrop-blur-md"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
            <span>{message}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="ml-1 cursor-pointer text-[#9aa7bd] transition hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
