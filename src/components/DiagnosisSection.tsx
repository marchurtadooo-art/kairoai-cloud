import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const DiagnosisSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    empresa: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase.functions.invoke("send-audit-request", {
        body: formData,
      });

      if (error) throw error;

      toast({
        title: "¡Solicitud enviada!",
        description: "Nos pondremos en contacto contigo en las próximas 24 horas.",
      });
      
      setFormData({ nombre: "", email: "", telefono: "", empresa: "" });
    } catch (error: any) {
      console.error("Error:", error);
      toast({
        title: "Error al enviar",
        description: "Hubo un problema. Por favor, intenta de nuevo.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const benefits = [
    "Análisis completo de tu negocio",
    "Identificación de oportunidades de automatización",
    "Propuesta personalizada sin compromiso",
  ];

  return (
    <section id="diagnostico" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal-light/30 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">
              Diagnóstico Gratuito
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4">
              ¿Tu empresa está lista para la <span className="gold-text">IA</span>?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Obtén tu Diagnóstico Gratuito y descubre cómo la automatización 
              puede transformar tu negocio.
            </p>
          </div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card rounded-3xl p-8 md:p-12"
          >
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
              {/* Benefits */}
              <div className="space-y-6">
                <h3 className="font-display text-2xl font-semibold">
                  Qué incluye tu diagnóstico
                </h3>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={benefit}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/90">{benefit}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="pt-6 border-t border-glass-border">
                  <p className="text-muted-foreground text-sm">
                    Responderemos en menos de 24 horas con un análisis 
                    personalizado para tu empresa.
                  </p>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <Input
                    name="nombre"
                    placeholder="Nombre completo"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="h-12 bg-secondary/50 border-glass-border focus:border-primary/50 placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="h-12 bg-secondary/50 border-glass-border focus:border-primary/50 placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <Input
                    name="telefono"
                    type="tel"
                    placeholder="Número de teléfono"
                    value={formData.telefono}
                    onChange={handleChange}
                    required
                    className="h-12 bg-secondary/50 border-glass-border focus:border-primary/50 placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <Input
                    name="empresa"
                    placeholder="Nombre de la empresa"
                    value={formData.empresa}
                    onChange={handleChange}
                    required
                    className="h-12 bg-secondary/50 border-glass-border focus:border-primary/50 placeholder:text-muted-foreground"
                  />
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Quiero mi Auditoría
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center pt-2">
                  Sin spam. Sin compromiso. Solo valor.
                </p>
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default DiagnosisSection;