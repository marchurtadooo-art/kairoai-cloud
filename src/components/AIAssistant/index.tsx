import { useState, useEffect } from "react";
import FloatingAIButton from "./FloatingAIButton";
import ChatDrawer from "./ChatDrawer";
import { ChatMessage, LeadFormData } from "./types";

const STORAGE_KEY = "kairo_ai_chat_history";

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // Load chat history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem(STORAGE_KEY);
    if (savedHistory) {
      try {
        const parsed = JSON.parse(savedHistory);
        setMessages(parsed);
      } catch (e) {
        console.error("Failed to parse chat history:", e);
      }
    }
  }, []);

  // Save chat history to localStorage when it changes
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  const handleOpen = () => {
    setIsOpen(true);
    // Add welcome message if no messages exist
    if (messages.length === 0) {
      setMessages([
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "Hola, soy el asistente de KAIRO AI. Puedo ayudarte con automatizaciones, chatbots, diseño web, integraciones y soporte. ¿Qué necesitas?",
          timestamp: new Date(),
        },
      ]);
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSendMessage = (content: string) => {
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
  };

  const handleAssistantResponse = (content: string) => {
    const assistantMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "assistant",
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, assistantMessage]);
  };

  const handleNewConversation = () => {
    setMessages([
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Hola, soy el asistente de KAIRO AI. Puedo ayudarte con automatizaciones, chatbots, diseño web, integraciones y soporte. ¿Qué necesitas?",
        timestamp: new Date(),
      },
    ]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleLeadSubmit = (data: LeadFormData) => {
    // Save lead to localStorage as fallback
    const existingLeads = localStorage.getItem("kairo_ai_leads");
    const leads = existingLeads ? JSON.parse(existingLeads) : [];
    leads.push({ ...data, timestamp: new Date().toISOString() });
    localStorage.setItem("kairo_ai_leads", JSON.stringify(leads));

    // Add confirmation message
    handleAssistantResponse(
      `¡Gracias ${data.nombre}! Hemos recibido tu solicitud para ${data.servicio}. Te contactaremos pronto.\n\nSi lo prefieres, puedes agendar una llamada directamente con Marc Hurtado.`
    );
  };

  return (
    <>
      <FloatingAIButton onClick={handleOpen} isOpen={isOpen} />
      <ChatDrawer
        isOpen={isOpen}
        onClose={handleClose}
        messages={messages}
        onSendMessage={handleSendMessage}
        onAssistantResponse={handleAssistantResponse}
        onNewConversation={handleNewConversation}
        onLeadSubmit={handleLeadSubmit}
      />
    </>
  );
};

export default AIAssistant;
