import { Bot, Users, Database, Workflow, Globe, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const ServicesSection = () => {
  const services = [
    {
      icon: Users,
      title: "Captación de Clientes",
      description: "Sistemas de generación de leads que trabajan en piloto automático 24/7.",
      category: "Automatización IA",
      size: "normal",
    },
    {
      icon: Bot,
      title: "Chatbots Inteligentes",
      description: "Asistentes virtuales que venden y dan soporte sin descanso. Respuestas instantáneas.",
      category: "Automatización IA",
      size: "large",
    },
    {
      icon: Database,
      title: "Gestión de CRM",
      description: "Entrada de datos automática y seguimientos programados. Nunca pierdas un lead.",
      category: "Automatización IA",
      size: "normal",
    },
    {
      icon: Workflow,
      title: "Optimización de Flujos",
      description: "Elimina cuellos de botella y acelera resultados paso a paso.",
      category: "Automatización IA",
      size: "normal",
    },
    {
      icon: Globe,
      title: "Diseño Web Premium",
      description: "Webs de lujo a medida. Diseño impecable que convierte visitantes en clientes fieles.",
      category: "Diseño Web",
      size: "large",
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

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-6xl mx-auto">
          {/* Captación de Clientes */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0 }}
            className="group glass-card p-6 lg:p-8 md:col-span-1"
          >
            <span className="inline-block text-xs font-medium text-primary/80 uppercase tracking-wider mb-4">
              {services[0].category}
            </span>
            <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-5">
              <Users className="w-6 h-6 text-primary-foreground icon-animate" />
            </div>
            <h3 className="font-display text-lg font-semibold mb-2">
              {services[0].title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {services[0].description}
            </p>
          </motion.div>

          {/* Chatbots - Large */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="group glass-card p-6 lg:p-8 md:col-span-1 lg:col-span-2 lg:row-span-2 flex flex-col"
          >
            <span className="inline-block text-xs font-medium text-primary/80 uppercase tracking-wider mb-4">
              {services[1].category}
            </span>
            <div className="w-16 h-16 rounded-xl bg-gradient-gold flex items-center justify-center mb-6">
              <Bot className="w-8 h-8 text-primary-foreground icon-animate" />
            </div>
            <h3 className="font-display text-2xl font-semibold mb-3">
              {services[1].title}
            </h3>
            <p className="text-muted-foreground leading-relaxed flex-grow">
              {services[1].description}
            </p>
            <div className="mt-6 flex items-center gap-2 text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Tecnología GPT Avanzada</span>
            </div>
          </motion.div>

          {/* CRM */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="group glass-card p-6 lg:p-8 md:col-span-1"
          >
            <span className="inline-block text-xs font-medium text-primary/80 uppercase tracking-wider mb-4">
              {services[2].category}
            </span>
            <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-5">
              <Database className="w-6 h-6 text-primary-foreground icon-animate" />
            </div>
            <h3 className="font-display text-lg font-semibold mb-2">
              {services[2].title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {services[2].description}
            </p>
          </motion.div>

          {/* Optimización */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="group glass-card p-6 lg:p-8 md:col-span-1"
          >
            <span className="inline-block text-xs font-medium text-primary/80 uppercase tracking-wider mb-4">
              {services[3].category}
            </span>
            <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-5">
              <Workflow className="w-6 h-6 text-primary-foreground icon-animate" />
            </div>
            <h3 className="font-display text-lg font-semibold mb-2">
              {services[3].title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {services[3].description}
            </p>
          </motion.div>

          {/* Diseño Web - Large */}
          <motion.div
            initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="group glass-card p-6 lg:p-8 md:col-span-2 lg:col-span-2"
          >
            <span className="inline-block text-xs font-medium text-primary/80 uppercase tracking-wider mb-4">
              {services[4].category}
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="w-16 h-16 rounded-xl bg-gradient-gold flex items-center justify-center flex-shrink-0">
                <Globe className="w-8 h-8 text-primary-foreground icon-animate" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold mb-2">
                  {services[4].title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {services[4].description}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;