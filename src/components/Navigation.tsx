import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass py-3" : "py-6"
      }`}
    >
      <div className="section-container flex items-center justify-between">
        <a href="#" className="font-mono text-lg font-semibold text-primary">
          KR<span className="text-muted-foreground">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("experience")}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Doświadczenie
          </button>
          <button
            onClick={() => scrollToSection("skills")}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Umiejętności
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            Kontakt
          </button>
        </div>

        <a 
          href="mailto:zekse00@gmail.com"
          className="font-mono text-xs px-4 py-2 rounded-full bg-gradient-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
        >
          Napisz
        </a>
      </div>
    </motion.nav>
  );
};

export default Navigation;
