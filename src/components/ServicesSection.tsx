import { Bot, Users, Database, Workflow, Globe, Star } from "lucide-react";
import { motion } from "framer-motion";

const ServicesSection = () => {
  const aiServices = [
    {
      icon: Users,
      title: "Captación de Clientes",
      description: "Sistemas de generación de leads que trabajan en piloto automático 24/7.",
      bestSeller: false,
    },
    {
      icon: Bot,
      title: "Chatbots Inteligentes",
      description: "Asistentes virtuales que venden y dan soporte sin descanso. Respuestas instantáneas.",
      bestSeller: true,
    },
    {
      icon: Database,
      title: "Gestión de CRM",
      description: "Entrada de datos automática y seguimientos programados. Nunca pierdas un lead.",
      bestSeller: false,
    },
    {
      icon: Workflow,
      title: "Optimización de Flujos",
      description: "Elimina cuellos de botella y acelera resultados paso a paso.",
      bestSeller: false,
    },
  ];

  return (
    <section id="servicios" className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-charcoal-light/50 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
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
        </motion.div>

        {/* AI Automation Grid - Uniform 2x2 */}
        <div className="max-w-5xl mx-auto mb-8">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary/80 text-xs font-medium uppercase tracking-widest mb-6 text-center"
          >
            Automatización IA
          </motion.p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {aiServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group glass-card p-6 relative ${service.bestSeller ? 'ring-2 ring-primary/50' : ''}`}
              >
                {/* Best Seller Badge */}
                {service.bestSeller && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                    <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-gold text-primary-foreground text-xs font-semibold shadow-lg">
                      <Star className="w-3 h-3 fill-current" />
                      <span>Más Vendido</span>
                    </div>
                  </div>
                )}

                <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-5">
                  <service.icon className="w-6 h-6 text-primary-foreground icon-animate" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Web Design - Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-5xl mx-auto"
        >
          <div className="glass-card p-8 lg:p-10">
            <span className="inline-block text-xs font-medium text-primary/80 uppercase tracking-wider mb-4">
              Diseño Web
            </span>
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-gold flex items-center justify-center flex-shrink-0">
                <Globe className="w-8 h-8 text-primary-foreground icon-animate" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold mb-2">
                  Diseño Web Premium
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Webs de lujo a medida. Diseño impecable que convierte visitantes en clientes fieles. 
                  Velocidad optimizada y experiencia de usuario excepcional.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;