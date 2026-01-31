import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CALENDLY_URL } from "./types";

interface CalendlyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CalendlyModal = ({ isOpen, onClose }: CalendlyModalProps) => {
  // Note: For a full Calendly embed, you would use the Calendly widget here
  // For now, this opens Calendly in a new tab for simplicity

  if (!CALENDLY_URL) {
    return null;
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-4 z-[60] md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[90%] md:max-w-3xl md:h-[80vh] bg-card border border-glass-border rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-glass-border">
              <h2 className="font-display text-lg font-semibold">
                Agendar llamada con Marc Hurtado
              </h2>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>
            <div className="p-4 h-[calc(100%-60px)] flex items-center justify-center">
              {/* TODO: Embed Calendly widget here when URL is configured */}
              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  Haz clic para abrir el calendario de Marc Hurtado
                </p>
                <Button
                  variant="gold"
                  onClick={() => {
                    window.open(CALENDLY_URL, "_blank");
                    onClose();
                  }}
                >
                  Abrir Calendly
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CalendlyModal;
