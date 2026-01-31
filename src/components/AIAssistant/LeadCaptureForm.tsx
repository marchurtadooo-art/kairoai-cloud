import { useState } from "react";
import { motion } from "framer-motion";
import { Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LeadFormData } from "./types";

interface LeadCaptureFormProps {
  onSubmit: (data: LeadFormData) => void;
  onCancel: () => void;
}

const LeadCaptureForm = ({ onSubmit, onCancel }: LeadCaptureFormProps) => {
  const [formData, setFormData] = useState<LeadFormData>({
    nombre: "",
    contacto: "",
    servicio: "web",
  });
  const [errors, setErrors] = useState<Partial<LeadFormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<LeadFormData> = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es requerido";
    }

    if (!formData.contacto.trim()) {
      newErrors.contacto = "El email o teléfono es requerido";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^[\d\s+()-]{9,}$/;
      if (!emailRegex.test(formData.contacto) && !phoneRegex.test(formData.contacto)) {
        newErrors.contacto = "Ingresa un email o teléfono válido";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-secondary/80 rounded-xl p-4 border border-glass-border"
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-foreground">
          Déjanos tus datos
        </h3>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          onClick={onCancel}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <Input
            placeholder="Tu nombre"
            value={formData.nombre}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, nombre: e.target.value }))
            }
            className="bg-background/50 text-sm"
          />
          {errors.nombre && (
            <p className="text-xs text-destructive mt-1">{errors.nombre}</p>
          )}
        </div>

        <div>
          <Input
            placeholder="Email o teléfono"
            value={formData.contacto}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, contacto: e.target.value }))
            }
            className="bg-background/50 text-sm"
          />
          {errors.contacto && (
            <p className="text-xs text-destructive mt-1">{errors.contacto}</p>
          )}
        </div>

        <div>
          <select
            value={formData.servicio}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                servicio: e.target.value as LeadFormData["servicio"],
              }))
            }
            className="w-full h-10 px-3 rounded-md border border-input bg-background/50 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="web">Diseño Web</option>
            <option value="automatizacion">Automatización</option>
            <option value="chatbot">Chatbot IA</option>
            <option value="otro">Otro</option>
          </select>
        </div>

        <Button type="submit" className="w-full gap-2" size="sm">
          <Send className="w-3 h-3" />
          Enviar
        </Button>
      </form>
    </motion.div>
  );
};

export default LeadCaptureForm;
