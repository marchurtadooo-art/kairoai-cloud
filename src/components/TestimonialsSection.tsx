import { Quote } from "lucide-react";
import { motion } from "framer-motion";

const TestimonialsSection = () => {
  const testimonials = [
    {
      company: "Diez INK",
      quote: "La combinación de web + IA fue un antes y un después. KAI entendió nuestra marca a la perfección.",
    },
    {
      company: "Robbinson House",
      quote: "Buscábamos exclusividad y lujo. El diseño es impecable.",
    },
    {
      company: "White Balear",
      quote: "El CRM y la captación de leads nos ahorran horas diarias. Equipo centrado en ventas, no en datos.",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-light/30 via-background to-charcoal-light/30" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-gold-light/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-primary/80 text-sm font-medium tracking-widest uppercase mb-4 block">
            Testimonios
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold">
            Resultados <span className="gold-text">Reales</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.company}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group relative"
            >
              {/* Card */}
              <div className="glass-card p-8 h-full flex flex-col relative overflow-hidden">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-gold-light/0 group-hover:from-primary/5 group-hover:to-gold-light/5 transition-all duration-500" />
                
                {/* Quote Icon */}
                <div className="mb-6 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-gold-light/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Quote className="w-5 h-5 text-primary" />
                  </div>
                </div>

                {/* Quote Text */}
                <blockquote className="text-muted-foreground leading-relaxed mb-8 flex-grow italic relative z-10">
                  "{testimonial.quote}"
                </blockquote>

                {/* Company Name */}
                <div className="border-t border-primary/10 pt-6 relative z-10">
                  <p className="font-display font-bold text-lg gold-text">
                    {testimonial.company}
                  </p>
                </div>
              </div>

              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 to-gold-light/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;