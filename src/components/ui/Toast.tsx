import { AnimatePresence, motion } from "framer-motion";
import { Check, Info } from "lucide-react";

export interface ToastMessage {
  id: number;
  text: string;
  tone?: "success" | "info";
}

interface ToastProps {
  toast: ToastMessage | null;
}

export function Toast({ toast }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-12 right-5 md:right-10 z-[90] pointer-events-none"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2.5 rounded-lg border border-[#F4F4F6]/15 bg-[#111116]/95 backdrop-blur-md px-4 py-2.5 font-mono-tech text-xs text-[#F4F4F6] shadow-2xl"
          >
            {toast.tone === "info" ? (
              <Info className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
            ) : (
              <Check className="w-3.5 h-3.5 text-[#FF5733] shrink-0" />
            )}
            <span className="leading-snug">{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
