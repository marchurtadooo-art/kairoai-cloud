import { motion } from "framer-motion";
import { QuickReply } from "./types";

interface QuickRepliesProps {
  replies: QuickReply[];
  onSelect: (message: string) => void;
}

const QuickReplies = ({ replies, onSelect }: QuickRepliesProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="flex flex-wrap gap-2"
    >
      {replies.map((reply, index) => (
        <motion.button
          key={reply.label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, delay: 0.1 * index }}
          onClick={() => onSelect(reply.message)}
          className="px-3 py-1.5 text-xs font-medium rounded-full border border-glass-border bg-secondary/50 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200"
        >
          {reply.label}
        </motion.button>
      ))}
    </motion.div>
  );
};

export default QuickReplies;
