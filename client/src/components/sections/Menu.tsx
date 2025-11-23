import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Download, Leaf, Flame, WheatOff } from "lucide-react";
import appetizerImg from "@assets/generated_images/gourmet_appetizer.png";
import mainImg from "@assets/generated_images/sophisticated_main_course.png";
import dessertImg from "@assets/generated_images/elegant_dessert.png";
import drinkImg from "@assets/generated_images/signature_craft_cocktail.png";

type Dish = {
  id: number;
  name: string;
  description: string;
  price: string;
  category: "entradas" | "platos fuertes" | "postres" | "bebidas";
  tags?: ("vegetarian" | "spicy" | "gluten-free")[];
  image?: string;
  featured?: boolean;
};

const menuItems: Dish[] = [
  // Entradas
  { id: 1, name: "Tartar de Atún Rojo", description: "Atún fresco, aguacate, sésamo negro y emulsión de wasabi.", price: "$18.00", category: "entradas", tags: ["gluten-free"], image: appetizerImg, featured: true },
  { id: 2, name: "Carpaccio de Res", description: "Finas láminas de solomillo, parmesano reggiano, alcaparras y aceite de trufa.", price: "$22.00", category: "entradas", tags: ["gluten-free"] },
  { id: 3, name: "Burrata Trufada", description: "Burrata fresca, tomates cherry confitados, pesto de albahaca y reducción de balsámico.", price: "$20.00", category: "entradas", tags: ["vegetarian"] },
  
  // Platos Fuertes
  { id: 4, name: "Filete Mignon", description: "Solomillo a la parrilla, puré de papa trufado y espárragos trigueros.", price: "$42.00", category: "platos fuertes", tags: ["gluten-free"], image: mainImg, featured: true },
  { id: 5, name: "Risotto de Setas Silvestres", description: "Arroz arborio, selección de setas de temporada y aceite de trufa blanca.", price: "$28.00", category: "platos fuertes", tags: ["vegetarian"] },
  { id: 6, name: "Salmón Glaseado", description: "Salmón noruego, glaseado de miso y jengibre, sobre cama de quinoa.", price: "$32.00", category: "platos fuertes", tags: ["gluten-free"] },
  { id: 7, name: "Pulpo a la Gallega Fusión", description: "Pulpo asado, crema de pimentón ahumado y papas rústicas.", price: "$34.00", category: "platos fuertes", tags: ["spicy"] },

  // Postres
  { id: 8, name: "Esfera de Chocolate", description: "Chocolate belga 70%, interior de mousse de avellana y salsa de caramelo caliente.", price: "$14.00", category: "postres", image: dessertImg, featured: true },
  { id: 9, name: "Tarta de Queso Deconstruida", description: "Crema de queso suave, crumble de galleta y frutos rojos frescos.", price: "$12.00", category: "postres", tags: ["vegetarian"] },
  
  // Bebidas
  { id: 10, name: "Signature Old Fashioned", description: "Bourbon premium, bitter de naranja, ahumado con madera de roble.", price: "$16.00", category: "bebidas", image: drinkImg, featured: true },
  { id: 11, name: "Vino Tinto de la Casa", description: "Selección especial del sommelier (Copa).", price: "$12.00", category: "bebidas" },
  { id: 12, name: "Limonada de Lavanda", description: "Limones frescos, jarabe de lavanda casero y agua con gas.", price: "$8.00", category: "bebidas", tags: ["vegetarian", "gluten-free"] },
];

export function Menu() {
  const categories = ["entradas", "platos fuertes", "postres", "bebidas"];

  const getIcon = (tag: string) => {
    switch (tag) {
      case "vegetarian": return <span title="Vegetariano"><Leaf className="w-4 h-4 text-green-600" /></span>;
      case "spicy": return <span title="Picante"><Flame className="w-4 h-4 text-red-500" /></span>;
      case "gluten-free": return <span title="Sin Gluten"><WheatOff className="w-4 h-4 text-amber-600" /></span>;
      default: return null;
    }
  };

  return (
    <section id="menu" className="py-20 bg-muted/30">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase mb-2 block">
            Nuestra Carta
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Sabores que Inspiran
          </h2>
        </div>

        <Tabs defaultValue="entradas" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="bg-transparent border-b border-border w-full max-w-2xl justify-between h-auto p-0 rounded-none">
              {categories.map((cat) => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className="capitalize text-lg font-serif data-[state=active]:text-primary data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-4 py-3 bg-transparent data-[state=active]:bg-transparent shadow-none"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map((category) => (
            <TabsContent key={category} value={category} className="mt-0">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid gap-8"
              >
                {/* Featured Item Header if exists */}
                {menuItems.find(i => i.category === category && i.featured) && (
                  <div className="mb-8 rounded-xl overflow-hidden bg-card shadow-lg border border-border/50 grid md:grid-cols-2">
                     <div className="h-64 md:h-auto relative">
                        <img 
                          src={menuItems.find(i => i.category === category && i.featured)?.image} 
                          alt="Featured Dish" 
                          className="w-full h-full object-cover absolute inset-0"
                        />
                     </div>
                     <div className="p-8 flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 rounded-full uppercase text-xs tracking-widest">
                            Recomendación del Chef
                          </Badge>
                        </div>
                        <h3 className="text-3xl font-serif font-bold mb-2">
                          {menuItems.find(i => i.category === category && i.featured)?.name}
                        </h3>
                        <p className="text-muted-foreground mb-6">
                          {menuItems.find(i => i.category === category && i.featured)?.description}
                        </p>
                        <div className="flex items-center justify-between mt-auto">
                           <span className="text-2xl font-bold text-primary">
                             {menuItems.find(i => i.category === category && i.featured)?.price}
                           </span>
                           <div className="flex gap-2">
                             {menuItems.find(i => i.category === category && i.featured)?.tags?.map(tag => (
                               <div key={tag} className="p-2 bg-muted rounded-full">
                                  {getIcon(tag)}
                               </div>
                             ))}
                           </div>
                        </div>
                     </div>
                  </div>
                )}

                {/* Regular Items */}
                <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
                  {menuItems.filter(item => item.category === category && !item.featured).map((item) => (
                    <div key={item.id} className="flex flex-col group">
                      <div className="flex justify-between items-baseline mb-2 border-b border-dashed border-border pb-2">
                        <h4 className="text-xl font-serif font-medium group-hover:text-primary transition-colors">
                          {item.name}
                        </h4>
                        <span className="text-lg font-bold ml-4">{item.price}</span>
                      </div>
                      <div className="flex justify-between items-start">
                        <p className="text-sm text-muted-foreground italic">
                          {item.description}
                        </p>
                        <div className="flex gap-2 ml-2 shrink-0">
                          {item.tags?.map(tag => (
                            <span key={tag}>{getIcon(tag)}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-16 text-center">
          <Button variant="outline" size="lg" className="gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <Download className="w-4 h-4" />
            Descargar Menú Completo (PDF)
          </Button>
        </div>
      </div>
    </section>
  );
}
