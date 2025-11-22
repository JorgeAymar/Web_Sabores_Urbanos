import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

export function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "María González",
      rating: 5,
      text: "Una experiencia inolvidable. La fusión de sabores es simplemente genial, y el servicio fue impecable. Definitivamente volveré.",
      role: "Cliente Frecuente"
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      rating: 5,
      text: "El mejor risotto que he probado en mi vida. El ambiente es perfecto para una cena romántica. Altamente recomendado.",
      role: "Foodie Local"
    },
    {
      id: 3,
      name: "Sophie Laurent",
      rating: 5,
      text: "Increíble atención al detalle. Cada plato es una obra de arte. El chef Alejandro realmente sabe lo que hace.",
      role: "Turista"
    },
    {
      id: 4,
      name: "Juan Pérez",
      rating: 5,
      text: "Excelente carta de vinos y coctelería. El ambiente es sofisticado pero relajado. Un must en la ciudad.",
      role: "Sommelier"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase mb-2 block">
            Testimoniales
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Lo Que Dicen Nuestros Clientes
          </h2>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 5000,
            }),
          ]}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {reviews.map((review) => (
              <CarouselItem key={review.id} className="md:basis-1/2 lg:basis-1/3 pl-4">
                <div className="p-1 h-full">
                  <Card className="h-full border-none shadow-md bg-card">
                    <CardContent className="flex flex-col p-8 h-full">
                      <div className="mb-6 text-primary">
                        <Quote className="w-10 h-10 opacity-20" />
                      </div>
                      <p className="text-muted-foreground mb-6 flex-grow italic">
                        "{review.text}"
                      </p>
                      <div className="mt-auto">
                        <div className="flex text-primary mb-2">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                        <p className="font-bold font-serif text-lg">{review.name}</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">{review.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12 border-primary text-primary hover:bg-primary hover:text-primary-foreground" />
          <CarouselNext className="hidden md:flex -right-12 border-primary text-primary hover:bg-primary hover:text-primary-foreground" />
        </Carousel>
      </div>
    </section>
  );
}
