import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ExternalLink } from "lucide-react";

const PortfolioSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  const partners = [
    {
      name: "Diez INK",
      solution: "Atención al Cliente IA + Web Premium",
    },
    {
      name: "Robbinson House",
      solution: "Diseño Web Exclusivo",
    },
    {
      name: "White Balear",
      solution: "Captación de Leads, CRM y Atención al Cliente",
    },
  ];

  return (
    <section id="portafolio" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal-900/50 to-background" />
      
      <div 
        ref={ref}
        className={`container mx-auto px-6 relative z-10 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary/80 text-sm font-medium tracking-widest uppercase mb-4 block">
            Portafolio
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Empresas que ya han dado el salto con{" "}
            <span className="gold-text">KAI</span>
          </h2>
        </div>

        {/* Partners Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className="group glass-card p-8 rounded-2xl border border-primary/10 hover:border-primary/30 transition-all duration-500 hover:scale-[1.02] cursor-pointer"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Company Icon/Badge */}
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-gold-light/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <ExternalLink className="w-6 h-6 text-primary" />
              </div>

              {/* Company Name */}
              <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {partner.name}
              </h3>

              {/* Solution */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {partner.solution}
              </p>

              {/* Decorative Line */}
              <div className="mt-6 h-0.5 bg-gradient-to-r from-primary/50 to-transparent w-0 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
