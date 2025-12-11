import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const DiagnosisSection = () => {
  const { ref, isVisible } = useScrollAnimation();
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
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast({
      title: "¡Solicitud enviada!",
      description: "Nos pondremos en contacto contigo en las próximas 24 horas.",
    });
    
    setFormData({ nombre: "", email: "", telefono: "", empresa: "" });
    setIsSubmitting(false);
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
        <div
          ref={ref}
          className={`max-w-4xl mx-auto transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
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
          <div className="glass-card rounded-3xl p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
              {/* Benefits */}
              <div className="space-y-6">
                <h3 className="font-display text-2xl font-semibold">
                  Qué incluye tu diagnóstico
                </h3>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div
                      key={benefit}
                      className={`flex items-start gap-3 transition-all duration-500 ${
                        isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                      }`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-foreground/90">{benefit}</span>
                    </div>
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
                  variant="gold"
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiagnosisSection;
