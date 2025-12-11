import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const PortfolioSection = () => {
  const partners = [
    {
      name: "Diez INK",
      solution: "Web + IA",
      fullSolution: "Atención al Cliente IA + Web Premium",
    },
    {
      name: "Robbinson House",
      solution: "Diseño Web",
      fullSolution: "Diseño Web Exclusivo",
    },
    {
      name: "White Balear",
      solution: "CRM + Leads",
      fullSolution: "Captación de Leads, CRM y Atención al Cliente",
    },
  ];

  return (
    <section id="portafolio" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal-light/50 to-background" />
      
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
            Portafolio
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Empresas que ya han dado el salto con{" "}
            <span className="gold-text">KAI</span>
          </h2>
        </motion.div>

        {/* Partners Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group glass-card p-8 cursor-pointer"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {partner.solution}
                </span>
              </div>

              {/* Company Icon/Badge */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-gold-light/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <ExternalLink className="w-6 h-6 text-primary icon-animate" />
              </div>

              {/* Company Name */}
              <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {partner.name}
              </h3>

              {/* Solution */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {partner.fullSolution}
              </p>

              {/* Decorative Line */}
              <div className="mt-6 h-0.5 bg-gradient-to-r from-primary/50 to-transparent w-0 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;