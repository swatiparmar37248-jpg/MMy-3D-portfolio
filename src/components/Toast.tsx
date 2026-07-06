import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, Info, Sparkles, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning';
  title: string;
  description?: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onRemoveToast: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toasts, onRemoveToast }) => {
  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 22, stiffness: 280 }}
            className="pointer-events-auto p-4 rounded-2xl bg-slate-950/95 text-white border border-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl flex items-start gap-3.5 relative overflow-hidden"
          >
            {/* Top Cyan Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500" />

            <div className="mt-0.5 shrink-0">
              {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
              {toast.type === 'info' && <Sparkles className="w-5 h-5 text-cyan-400" />}
              {toast.type === 'warning' && <AlertCircle className="w-5 h-5 text-amber-400" />}
            </div>

            <div className="flex-1 space-y-0.5 pr-2">
              <h4 className="text-xs font-mono font-bold text-white tracking-wider uppercase">
                {toast.title}
              </h4>
              {toast.description && (
                <p className="text-xs text-slate-300 font-medium leading-relaxed">
                  {toast.description}
                </p>
              )}
            </div>

            <button
              onClick={() => onRemoveToast(toast.id)}
              className="text-slate-500 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
