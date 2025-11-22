import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <div>
            <span className="text-primary font-medium tracking-widest uppercase mb-2 block">
              Ubicación & Contacto
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-8">
              Visítanos
            </h2>
            <p className="text-muted-foreground mb-10 max-w-md">
              Estamos ubicados en el corazón histórico de la ciudad, en un edificio restaurado que combina la arquitectura clásica con nuestro diseño moderno.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-muted rounded-full text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold font-serif text-lg mb-1">Dirección</h4>
                  <p className="text-muted-foreground">Calle Principal 123, Centro Histórico<br />Ciudad, CP 12345</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-muted rounded-full text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold font-serif text-lg mb-1">Teléfono</h4>
                  <p className="text-muted-foreground mb-1">+123 456 7890</p>
                  <a href="tel:+1234567890" className="text-primary text-sm font-medium hover:underline">Llamar ahora</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-muted rounded-full text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold font-serif text-lg mb-1">Email</h4>
                  <p className="text-muted-foreground">reservas@saborurbano.com</p>
                  <p className="text-muted-foreground">info@saborurbano.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-muted rounded-full text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold font-serif text-lg mb-1">Horario</h4>
                  <p className="text-muted-foreground">Lunes - Jueves: 13:00 - 23:00</p>
                  <p className="text-muted-foreground">Viernes - Sábado: 13:00 - 00:00</p>
                  <p className="text-muted-foreground">Domingo: 13:00 - 22:00</p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <Button variant="outline" size="icon" className="rounded-full w-12 h-12 hover:bg-primary hover:text-primary-foreground hover:border-primary">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full w-12 h-12 hover:bg-primary hover:text-primary-foreground hover:border-primary">
                <Facebook className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="h-[400px] md:h-auto min-h-[400px] bg-muted rounded-xl overflow-hidden relative shadow-inner">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3762.539555923456!2d-99.16766468509657!3d19.43260178688443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1f8cac7497463%3A0x8e4d469004a8550b!2sPalacio%20de%20Bellas%20Artes!5e0!3m2!1sen!2smx!4v1629482763456!5m2!1sen!2smx" 
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen={true} 
              loading="lazy"
              className="grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
