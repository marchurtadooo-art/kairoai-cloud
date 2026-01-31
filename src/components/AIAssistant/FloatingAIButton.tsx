import { motion, AnimatePresence } from "framer-motion";
import { Bot, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FloatingAIButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

const FloatingAIButton = ({ onClick, isOpen }: FloatingAIButtonProps) => {
  return (
    <motion.button
      onClick={onClick}
      className={cn(
        "fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center",
        "bg-gradient-to-br from-primary to-gold-light",
        "shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40",
        "transition-all duration-300 group",
        "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background",
        "safe-area-inset-bottom"
      )}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isOpen ? "Cerrar Asistente IA" : "Abrir Asistente IA"}
      title="Asistente IA"
    >
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="close"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <X className="w-6 h-6 text-primary-foreground" />
          </motion.div>
        ) : (
          <motion.div
            key="bot"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Bot className="w-6 h-6 text-primary-foreground" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Online indicator */}
      {!isOpen && (
        <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
        </span>
      )}
    </motion.button>
  );
};

export default FloatingAIButton;
