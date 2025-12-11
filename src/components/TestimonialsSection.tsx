import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Quote } from "lucide-react";

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  const testimonials = [
    {
      company: "Diez INK",
      quote: "La combinación de nuestra nueva web con la atención al cliente automatizada ha sido un antes y un después. KAI entendió nuestra marca a la perfección y la tecnología funciona sola.",
    },
    {
      company: "Robbinson House",
      quote: "Buscábamos una web que respirara exclusividad y lujo, y KAI superó las expectativas. El diseño es impecable y la velocidad asombrosa.",
    },
    {
      company: "White Balear",
      quote: "La implementación del CRM y la captación de leads nos ha ahorrado horas de trabajo manual diario. Ahora nuestro equipo se centra en cerrar ventas, no en organizar datos.",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/30 via-background to-charcoal-900/30" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-gold-light/5 rounded-full blur-3xl" />

      <div
        ref={ref}
        className={`container mx-auto px-6 relative z-10 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary/80 text-sm font-medium tracking-widest uppercase mb-4 block">
            Testimonios
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">
            Resultados <span className="gold-text">Reales</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.company}
              className="group relative"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Card */}
              <div className="glass-card p-8 rounded-2xl border border-primary/10 hover:border-primary/20 transition-all duration-500 h-full flex flex-col">
                {/* Quote Icon */}
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-gold-light/10 flex items-center justify-center">
                    <Quote className="w-5 h-5 text-primary" />
                  </div>
                </div>

                {/* Quote Text */}
                <blockquote className="text-muted-foreground leading-relaxed mb-8 flex-grow italic">
                  "{testimonial.quote}"
                </blockquote>

                {/* Company Name */}
                <div className="border-t border-primary/10 pt-6">
                  <p className="font-display font-bold text-lg gold-text">
                    {testimonial.company}
                  </p>
                </div>
              </div>

              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-gold-light/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
