import { motion } from "framer-motion";
import { Award, Users, Utensils } from "lucide-react";
import chefImage from "@assets/generated_images/professional_chef_portrait.png";

export function About() {
  const stats = [
    { icon: <Award className="w-6 h-6 text-primary" />, value: "15+", label: "Años de Experiencia" },
    { icon: <Utensils className="w-6 h-6 text-primary" />, value: "3", label: "Estrellas Michelin" },
    { icon: <Users className="w-6 h-6 text-primary" />, value: "50k+", label: "Clientes Felices" },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary font-medium tracking-widest uppercase block mb-4">
              Nuestra Historia
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Pasión por la <span className="italic text-secondary">Excelencia</span> Culinaria
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                SABOR URBANO nació del sueño de fusionar la sofisticación de la alta cocina europea con la calidez y riqueza de los ingredientes locales. Fundado en 2010, nuestro restaurante se ha convertido en un referente gastronómico en el centro de la ciudad.
              </p>
              <p>
                Nuestra misión es simple: crear experiencias memorables a través de sabores que cuentan historias. Cada plato es una obra de arte, diseñada para despertar los sentidos y celebrar la diversidad de nuestra cultura culinaria.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-border">
              {stats.map((stat, index) => (
                <div key={index} className="text-center md:text-left">
                  <div className="flex justify-center md:justify-start mb-2">{stat.icon}</div>
                  <div className="text-2xl md:text-3xl font-serif font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl aspect-[3/4] max-w-md mx-auto md:ml-auto">
              <img 
                src={chefImage} 
                alt="Chef Ejecutivo" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <p className="font-serif text-2xl font-bold">Alejandro Volkov</p>
                <p className="text-primary text-sm uppercase tracking-wider">Chef Ejecutivo</p>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-primary/30 z-0 hidden md:block rounded-full" />
            <div className="absolute -top-6 -left-6 w-64 h-64 bg-secondary/5 z-0 hidden md:block rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
