import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Doświadczenie", href: "#experience" },
  { label: "Umiejętności", href: "#skills" },
  { label: "Kontakt", href: "#contact" },
];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id.replace("#", ""));
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation - Floating Box */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 hidden md:block"
      >
        <div className={`flex items-center gap-2 px-2 py-2 rounded-full border border-border bg-background/80 backdrop-blur-xl transition-all duration-500 ${
          scrolled ? "shadow-lg shadow-black/5" : ""
        }`}>
          {/* Logo */}
          <motion.a 
            href="#" 
            className="font-mono text-sm font-bold tracking-tight px-4 py-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            KR<span className="text-muted-foreground">.</span>
          </motion.a>

          {/* Nav links */}
          {navLinks.map((link, index) => (
            <motion.button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className="text-sm text-muted-foreground hover:text-foreground hover:bg-accent px-4 py-2 rounded-full transition-all"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              {link.label}
            </motion.button>
          ))}

          <div className="w-px h-6 bg-border mx-1" />
          
          <ThemeToggle />

          {/* CTA button */}
          <motion.a
            href="mailto:zekse00@gmail.com"
            className="px-5 py-2 rounded-full bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Napisz
          </motion.a>
        </div>
      </motion.nav>

      {/* Mobile Navigation - Bottom Bar */}
      <div className="md:hidden fixed bottom-6 left-4 right-4 z-50">
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-background/90 backdrop-blur-xl rounded-2xl border border-border shadow-xl p-2"
        >
          <AnimatePresence mode="wait">
            {mobileMenuOpen ? (
              <motion.div
                key="expanded"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="flex flex-col gap-1 p-2 pb-4">
                  {navLinks.map((link, index) => (
                    <motion.button
                      key={link.href}
                      onClick={() => scrollToSection(link.href)}
                      className="text-left px-4 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-xl transition-all"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {link.label}
                    </motion.button>
                  ))}
                  <motion.a
                    href="mailto:zekse00@gmail.com"
                    className="px-4 py-3 rounded-xl bg-foreground text-background text-sm font-medium text-center mt-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    Napisz do mnie
                  </motion.a>
                </div>
                <div className="border-t border-border pt-2 px-2">
                  <div className="flex items-center justify-between">
                    <ThemeToggle />
                    <button
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-accent transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-between px-2"
              >
                <motion.a 
                  href="#" 
                  className="font-mono text-sm font-bold tracking-tight px-3 py-2"
                  whileTap={{ scale: 0.95 }}
                >
                  KR<span className="text-muted-foreground">.</span>
                </motion.a>

                <div className="flex items-center gap-1">
                  <ThemeToggle />
                  <button
                    onClick={() => setMobileMenuOpen(true)}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-accent transition-colors"
                  >
                    <Menu className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
};

export default Navigation;
