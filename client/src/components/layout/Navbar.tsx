import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#hero" },
    { name: "Sobre Nosotros", href: "#about" },
    { name: "Menú", href: "#menu" },
    { name: "Galería", href: "#gallery" },
    { name: "Reservas", href: "#reservations" },
    { name: "Contacto", href: "#contact" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm py-3 border-b border-border/50"
          : "bg-transparent text-white"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection("#hero")}>
          <UtensilsCrossed className={cn("h-6 w-6", isScrolled ? "text-primary" : "text-white")} />
          <span className={cn("text-xl font-serif font-bold tracking-widest", isScrolled ? "text-foreground" : "text-white")}>
            SABOR URBANO
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary uppercase tracking-wider",
                isScrolled ? "text-foreground/80" : "text-white/90"
              )}
            >
              {link.name}
            </button>
          ))}
          <Button 
            variant={isScrolled ? "default" : "secondary"} 
            className={cn("font-serif ml-4", !isScrolled && "bg-primary text-primary-foreground hover:bg-primary/90")}
            onClick={() => scrollToSection("#reservations")}
          >
            Reservar Mesa
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={cn(isScrolled ? "text-foreground" : "text-white")}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l border-border">
              <div className="flex flex-col gap-8 mt-10">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => {
                      scrollToSection(link.href);
                      // Close sheet logic would go here ideally, but simple implementation for now
                    }}
                    className="text-2xl font-serif font-medium text-foreground hover:text-primary text-left transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
                <Button size="lg" className="w-full mt-4" onClick={() => scrollToSection("#reservations")}>
                  Reservar Mesa
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
