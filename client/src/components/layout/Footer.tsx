import { UtensilsCrossed, Facebook, Instagram, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="bg-[#1C1C1C] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-16 border-b border-white/10 pb-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="h-8 w-8 text-primary" />
              <span className="text-2xl font-serif font-bold tracking-widest">
                SABOR URBANO
              </span>
            </div>
            <p className="text-white/60 max-w-xs">
              Cocina de autor donde la tradición se encuentra con la innovación. Una experiencia culinaria para todos los sentidos.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white/60 hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-white/60 hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-white/60 hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-serif font-bold text-lg mb-6 text-primary">Explorar</h4>
              <ul className="space-y-4">
                <li><a href="#hero" className="text-white/60 hover:text-white transition-colors">Inicio</a></li>
                <li><a href="#about" className="text-white/60 hover:text-white transition-colors">Nosotros</a></li>
                <li><a href="#menu" className="text-white/60 hover:text-white transition-colors">Menú</a></li>
                <li><a href="#gallery" className="text-white/60 hover:text-white transition-colors">Galería</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif font-bold text-lg mb-6 text-primary">Servicio</h4>
              <ul className="space-y-4">
                <li><a href="#reservations" className="text-white/60 hover:text-white transition-colors">Reservaciones</a></li>
                <li><a href="#" className="text-white/60 hover:text-white transition-colors">Eventos Privados</a></li>
                <li><a href="#" className="text-white/60 hover:text-white transition-colors">Gift Cards</a></li>
                <li><a href="#contact" className="text-white/60 hover:text-white transition-colors">Contacto</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-6 text-primary">Newsletter</h4>
            <p className="text-white/60 mb-4">Suscríbete para recibir noticias, nuevos menús y eventos exclusivos.</p>
            <div className="flex gap-2">
              <Input placeholder="Tu email" className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-primary" />
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Enviar
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
          <p>© {new Date().getFullYear()} Sabor Urbano. Todos los derechos reservados.</p>
          <p className="mt-2 md:mt-0">Diseñado por Replit Design</p>
        </div>
      </div>
    </footer>
  );
}
