import { CheckCircle2, User } from "lucide-react";
import { motion } from "framer-motion";

const AboutSection = () => {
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
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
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

          {/* Right: Portrait + Highlights Card */}
          <div className="relative">
            {/* Portrait Placeholder with glowing frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mb-8"
            >
              <div className="aspect-square max-w-xs mx-auto rounded-2xl bg-gradient-to-br from-charcoal-light to-secondary overflow-hidden relative">
                {/* Glowing border */}
                <div className="absolute inset-0 rounded-2xl border-2 border-primary/30" />
                <div className="absolute inset-0 rounded-2xl shadow-[0_0_60px_hsla(43,74%,49%,0.3)]" />
                
                {/* Placeholder icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="w-12 h-12 text-primary/50" />
                  </div>
                </div>
                
                {/* Decorative gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
            </motion.div>

            {/* Highlights Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="glass-card rounded-3xl p-8 lg:p-10"
            >
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-gold opacity-10 rounded-tr-3xl rounded-bl-3xl" />
              
              <h3 className="font-display text-2xl font-semibold mb-8">
                Por qué elegir <span className="gold-text">KAI</span>
              </h3>

              <div className="space-y-5">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-foreground font-medium">{item}</span>
                  </motion.div>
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
            </motion.div>

            {/* Floating accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;