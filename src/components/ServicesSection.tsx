import { Bot, Users, Database, Workflow, Globe } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  const services = [
    {
      icon: Users,
      title: "Captación de Clientes",
      description:
        "Sistemas de generación de leads que trabajan en piloto automático. Atrae clientes potenciales las 24 horas.",
      category: "Automatización IA",
    },
    {
      icon: Bot,
      title: "Atención al Cliente",
      description:
        "Chatbots inteligentes que venden y dan soporte 24/7. Respuestas instantáneas, clientes satisfechos.",
      category: "Automatización IA",
    },
    {
      icon: Database,
      title: "Gestión de CRM",
      description:
        "Entrada de datos automática y seguimientos programados. Nunca pierdas un lead por olvido.",
      category: "Automatización IA",
    },
    {
      icon: Workflow,
      title: "Optimización de Flujos",
      description:
        "Optimiza tus procesos internos paso a paso. Elimina cuellos de botella y acelera resultados.",
      category: "Automatización IA",
    },
    {
      icon: Globe,
      title: "Diseño Web Premium",
      description:
        "Sitios web de alto impacto, personalizados a tu gusto. Diseño que convierte visitantes en clientes.",
      category: "Diseño Web",
    },
  ];

  return (
    <section id="servicios" className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal-light/50 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-primary text-sm font-medium uppercase tracking-wider">
            Nuestros Servicios
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Soluciones que <span className="gold-text">Transforman</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Desde la automatización inteligente hasta el diseño web premium, 
            cubrimos todo lo que tu empresa necesita para destacar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative glass-card rounded-2xl p-8 transition-all duration-700 hover:border-primary/50 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              } ${service.title === "Diseño Web Premium" ? "lg:col-span-1 md:col-span-2 lg:col-start-2" : ""}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Category Badge */}
              <span className="inline-block text-xs font-medium text-primary/80 uppercase tracking-wider mb-4">
                {service.category}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-6 h-6 text-primary-foreground" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
