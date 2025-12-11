import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { CheckCircle2 } from "lucide-react";

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  const highlights = [
    "+4 años de experiencia tecnológica",
    "Nativo digital, visión innovadora",
    "Automatizaciones ágiles y precisas",
    "Sistemas que devuelven tu tiempo",
  ];

  return (
    <section id="nosotros" className="py-24 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div
          ref={ref}
          className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Left: Content */}
          <div>
            <span className="text-primary text-sm font-medium uppercase tracking-wider">
              Sobre Nosotros
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-2">
              Innovación Nativa,
            </h2>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="gold-text">Experiencia Real</span>
            </h2>
            <p className="text-muted-foreground text-sm uppercase tracking-wider mb-8">
              Detrás de KAIRO AI
            </p>

            <div className="space-y-6 text-foreground/90 leading-relaxed">
              <p>
                Soy un apasionado de la tecnología con más de 4 años de trayectoria 
                en el sector informático. Fundé KAI con una visión clara: la 
                Inteligencia Artificial no es el futuro, es el presente, y las 
                empresas que no se adapten hoy, perderán su ventaja mañana.
              </p>
              <p>
                Mi juventud no es solo un dato demográfico, es mi mayor activo. 
                Como nativo digital, entiendo la evolución tecnológica no como un 
                cambio forzado, sino como un lenguaje natural. Esto me permite 
                diseñar automatizaciones ágiles y soluciones web que no solo se ven 
                increíbles, sino que funcionan con la precisión de un reloj suizo.
              </p>
              <p className="text-foreground font-medium">
                En KAI, no vendemos 'humo'; construimos sistemas que te devuelven 
                lo más valioso que tienes: tu tiempo.
              </p>
            </div>
          </div>

          {/* Right: Highlights Card */}
          <div className="relative">
            <div className="glass-card rounded-3xl p-8 lg:p-10">
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-gold opacity-10 rounded-tr-3xl rounded-bl-3xl" />
              
              <h3 className="font-display text-2xl font-semibold mb-8">
                Por qué elegir <span className="gold-text">KAI</span>
              </h3>

              <div className="space-y-5">
                {highlights.map((item, index) => (
                  <div
                    key={item}
                    className={`flex items-center gap-4 transition-all duration-500 ${
                      isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                    }`}
                    style={{ transitionDelay: `${300 + index * 100}ms` }}
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-foreground font-medium">{item}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 mt-10 pt-8 border-t border-glass-border">
                <div>
                  <div className="font-display text-3xl font-bold gold-text">+4</div>
                  <div className="text-muted-foreground text-sm mt-1">Años de experiencia</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-bold gold-text">24/7</div>
                  <div className="text-muted-foreground text-sm mt-1">Sistemas activos</div>
                </div>
              </div>
            </div>

            {/* Floating accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
