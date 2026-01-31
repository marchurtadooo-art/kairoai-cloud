import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer id="contacto" className="py-16 border-t border-glass-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <span className="font-display text-2xl font-bold gold-text">KAI</span>
            <p className="text-muted-foreground mt-4 leading-relaxed">
              Transformamos negocios mediante Inteligencia Artificial y 
              Diseño Web de Alto Impacto.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Enlaces</h4>
            <nav className="space-y-3">
              <a href="#servicios" className="block text-muted-foreground hover:text-foreground transition-colors">
                Servicios
              </a>
              <a href="#nosotros" className="block text-muted-foreground hover:text-foreground transition-colors">
                Nosotros
              </a>
              <a href="#diagnostico" className="block text-muted-foreground hover:text-foreground transition-colors">
                Diagnóstico Gratuito
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contacto</h4>
            <div className="space-y-3">
              <a 
                href="mailto:marchurtadooo@gmail.com" 
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="w-4 h-4 text-primary" />
                marchurtadooo@gmail.com
              </a>
              <a 
                href="tel:+34680639760"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Phone className="w-4 h-4 text-primary" />
                +34 680 639 760
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-glass-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">
            KAIRO AI © 2024. Todos los derechos reservados.
          </p>
          <Button variant="gold" asChild>
            <a 
              href="#diagnostico"
              className="gap-2"
            >
              Solicitar Diagnóstico Gratuito
            </a>
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
