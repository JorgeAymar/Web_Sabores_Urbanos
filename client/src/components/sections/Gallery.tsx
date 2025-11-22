import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

import img1 from "@assets/generated_images/signature_fusion_dish_for_hero_section.png";
import img2 from "@assets/generated_images/elegant_restaurant_interior.png";
import img3 from "@assets/generated_images/gourmet_appetizer.png";
import img4 from "@assets/generated_images/sophisticated_main_course.png";
import img5 from "@assets/generated_images/elegant_dessert.png";
import img6 from "@assets/generated_images/signature_craft_cocktail.png";

const galleryImages = [
  { id: 1, src: img1, alt: "Plato Signature", span: "col-span-1 md:col-span-2 row-span-2" },
  { id: 2, src: img2, alt: "Interior Restaurante", span: "col-span-1" },
  { id: 3, src: img3, alt: "Appetizer", span: "col-span-1" },
  { id: 4, src: img4, alt: "Plato Fuerte", span: "col-span-1" },
  { id: 5, src: img5, alt: "Postre", span: "col-span-1" },
  { id: 6, src: img6, alt: "Coctel", span: "col-span-1 md:col-span-2" },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-medium tracking-widest uppercase mb-2 block">
            Galería
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
            Un Vistazo a la Experiencia
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[300px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              className={`relative overflow-hidden rounded-lg cursor-pointer group ${image.span}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <ZoomIn className="text-white w-10 h-10" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
          <DialogContent className="max-w-5xl bg-transparent border-none shadow-none p-0 flex items-center justify-center">
             {selectedImage && (
               <div className="relative w-full h-full max-h-[90vh] flex items-center justify-center">
                  <img 
                    src={selectedImage} 
                    alt="Gallery Fullscreen" 
                    className="max-w-full max-h-[85vh] object-contain rounded-md shadow-2xl"
                  />
               </div>
             )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
