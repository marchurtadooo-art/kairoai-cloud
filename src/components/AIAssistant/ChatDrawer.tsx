import { useRef, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, RotateCcw, Calendar, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { ChatMessage, LeadFormData, QUICK_REPLIES, CALENDLY_URL } from "./types";
import ChatBubble from "./ChatBubble";
import QuickReplies from "./QuickReplies";
import LeadCaptureForm from "./LeadCaptureForm";
import CalendlyModal from "./CalendlyModal";

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  onAssistantResponse: (message: string) => void;
  onNewConversation: () => void;
  onLeadSubmit: (data: LeadFormData) => void;
}

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-assistant`;

const ChatDrawer = ({
  isOpen,
  onClose,
  messages,
  onSendMessage,
  onAssistantResponse,
  onNewConversation,
  onLeadSubmit,
}: ChatDrawerProps) => {
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [showCalendly, setShowCalendly] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when drawer opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamingContent]);

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  const streamChat = useCallback(async (userMessage: string) => {
    setIsTyping(true);
    setStreamingContent("");

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [
            ...messages.map((m) => ({ role: m.role, content: m.content })),
            { role: "user", content: userMessage },
          ],
        }),
      });

      if (!resp.ok || !resp.body) {
        throw new Error("Failed to start stream");
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let assistantContent = "";
      let streamDone = false;

      while (!streamDone) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") {
            streamDone = true;
            break;
          }

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              assistantContent += content;
              setStreamingContent(assistantContent);
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }

      setStreamingContent("");
      onAssistantResponse(assistantContent);

      // Check if we should show lead form
      if (
        userMessage.toLowerCase().includes("presupuesto") ||
        userMessage.toLowerCase().includes("precio") ||
        userMessage.toLowerCase().includes("cotización") ||
        userMessage.toLowerCase().includes("propuesta")
      ) {
        setShowLeadForm(true);
      }
    } catch (error) {
      console.error("Chat error:", error);
      onAssistantResponse(
        "Lo siento, hubo un error al procesar tu mensaje. Por favor, intenta de nuevo o agenda una llamada con Marc Hurtado."
      );
    } finally {
      setIsTyping(false);
    }
  }, [messages, onAssistantResponse]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const message = input.trim();
    setInput("");
    onSendMessage(message);

    // Check for calendar intent
    if (
      message.toLowerCase().includes("agendar") ||
      message.toLowerCase().includes("llamada") ||
      message.toLowerCase().includes("cita") ||
      message.toLowerCase().includes("marc")
    ) {
      setTimeout(() => {
        onAssistantResponse(
          "¡Perfecto! Puedes agendar una llamada directamente con Marc Hurtado haciendo clic en el botón de abajo."
        );
        setShowCalendly(true);
      }, 500);
      return;
    }

    streamChat(message);
  };

  const handleQuickReply = (message: string) => {
    onSendMessage(message);

    if (message.includes("agendar") || message.includes("Marc")) {
      setTimeout(() => {
        onAssistantResponse(
          "¡Perfecto! Puedes agendar una llamada directamente con Marc Hurtado haciendo clic en el botón de abajo."
        );
        setShowCalendly(true);
      }, 500);
      return;
    }

    streamChat(message);
  };

  const handleLeadSubmit = (data: LeadFormData) => {
    setShowLeadForm(false);
    onLeadSubmit(data);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
              onClick={onClose}
              aria-hidden="true"
            />

            {/* Chat Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={cn(
                "fixed z-50 bg-card border border-glass-border rounded-2xl shadow-2xl",
                "flex flex-col overflow-hidden",
                // Mobile: full width except margins
                "bottom-24 right-4 left-4 max-h-[70vh]",
                // Desktop: fixed width on right
                "lg:left-auto lg:right-6 lg:bottom-24 lg:w-[400px] lg:max-h-[600px]"
              )}
              role="dialog"
              aria-modal="true"
              aria-label="Asistente IA de KAIRO AI"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-glass-border bg-secondary/50">
                <div>
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    Asistente IA
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Resuelve dudas sobre automatizaciones, webs y servicios
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="shrink-0"
                  aria-label="Cerrar chat"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                <div className="space-y-4">
                  {messages.map((message) => (
                    <ChatBubble key={message.id} message={message} />
                  ))}

                  {/* Streaming content */}
                  {streamingContent && (
                    <ChatBubble
                      message={{
                        id: "streaming",
                        role: "assistant",
                        content: streamingContent,
                        timestamp: new Date(),
                      }}
                    />
                  )}

                  {/* Typing indicator */}
                  {isTyping && !streamingContent && (
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Escribiendo...</span>
                    </div>
                  )}

                  {/* Lead capture form */}
                  {showLeadForm && (
                    <LeadCaptureForm
                      onSubmit={handleLeadSubmit}
                      onCancel={() => setShowLeadForm(false)}
                    />
                  )}
                </div>
              </ScrollArea>

              {/* Quick replies */}
              {messages.length <= 2 && !isTyping && (
                <div className="px-4 pb-2">
                  <QuickReplies replies={QUICK_REPLIES} onSelect={handleQuickReply} />
                </div>
              )}

              {/* Schedule call CTA */}
              {showCalendly && (
                <div className="px-4 pb-2">
                  <Button
                    variant="gold"
                    className="w-full gap-2"
                    onClick={() => window.open(CALENDLY_URL, "_blank")}
                  >
                    <Calendar className="w-4 h-4" />
                    Agendar llamada con Marc Hurtado
                  </Button>
                </div>
              )}

              {/* Input */}
              <form onSubmit={handleSubmit} className="p-4 border-t border-glass-border">
                <div className="flex items-center gap-2">
                  <Input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Escribe tu pregunta..."
                    className="flex-1 bg-secondary/50"
                    disabled={isTyping}
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!input.trim() || isTyping}
                    className="shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-2 mt-3">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={onNewConversation}
                    className="text-xs gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Nueva conversación
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(CALENDLY_URL, "_blank")}
                    className="text-xs gap-1 ml-auto"
                  >
                    <Calendar className="w-3 h-3" />
                    Agendar llamada
                  </Button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CalendlyModal isOpen={false} onClose={() => {}} />
    </>
  );
};

export default ChatDrawer;
