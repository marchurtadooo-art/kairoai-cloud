import { Clock, TrendingDown, Zap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const WhyAISection = () => {
  const { ref, isVisible } = useScrollAnimation();

  const cards = [
    {
      icon: Clock,
      title: "Ahorro de Tiempo",
      description:
        "Automatiza tareas repetitivas y libera horas preciosas cada semana. Tu tiempo vale más que cualquier rutina manual.",
    },
    {
      icon: TrendingDown,
      title: "Reducción de Costes",
      description:
        "Elimina errores humanos y reduce gastos operativos. La IA trabaja 24/7 sin vacaciones ni bajas.",
    },
    {
      icon: Zap,
      title: "Escalabilidad 24/7",
      description:
        "Tu negocio crece mientras duermes. Los sistemas automatizados escalan sin límites ni costes adicionales.",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            ¿Por qué <span className="gold-text">IA</span> ahora?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Las empresas que adoptan IA hoy liderarán el mercado mañana. No esperes más.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, index) => (
            <div
              key={card.title}
              className={`group glass-card rounded-2xl p-8 transition-all duration-700 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Icon Container */}
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                <card.icon className="w-7 h-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                {card.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {card.description}
              </p>

              {/* Bottom accent line */}
              <div className="mt-6 h-0.5 w-0 bg-gradient-gold group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyAISection;
