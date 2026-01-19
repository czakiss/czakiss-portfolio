import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Phone, Linkedin, Github, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "zekse00@gmail.com",
    href: "mailto:zekse00@gmail.com",
  },
  {
    icon: Phone,
    label: "Telefon",
    value: "+48 792 706 200",
    href: "tel:+48792706200",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "rekaskamil",
    href: "https://linkedin.com/in/rekaskamil",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com",
    href: "https://github.com",
  },
];

const ContactSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative overflow-hidden" id="contact" ref={containerRef}>
      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] opacity-15 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-orange-500/50 via-amber-500/20 to-transparent blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <motion.span 
            className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30 text-sm font-mono text-orange-500 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            KONTAKT
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Porozmawiajmy o{" "}
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
              współpracy
            </span>
          </h2>
        </motion.div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left column - CTA */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Szukasz doświadczonego developera do swojego projektu? 
              Jestem otwarty na nowe wyzwania i ciekawe współprace.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:shadow-lg hover:shadow-orange-500/30 border-0 rounded-full px-8 py-6 text-base font-medium transition-all"
              >
                <a href="mailto:zekse00@gmail.com">
                  <span className="flex items-center gap-2">
                    Napisz do mnie
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-8 py-6 text-base border-border hover:bg-orange-500/10 hover:text-orange-500 hover:border-orange-500/50 transition-all"
              >
                <a href="https://linkedin.com/in/rekaskamil" target="_blank" rel="noopener noreferrer">
                  <span className="flex items-center gap-2">
                    LinkedIn
                    <Linkedin className="w-4 h-4" />
                  </span>
                </a>
              </Button>
            </div>

            {/* Quick info */}
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-orange-500" />
                </div>
                <span>Polska / Remote</span>
              </div>
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-orange-500" />
                </div>
                <span>Dostępny od zaraz</span>
              </div>
            </div>
          </motion.div>

          {/* Right column - Contact links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-0"
          >
            {contactLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="group flex items-center justify-between py-6 border-b border-border hover:border-orange-500/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:border-transparent transition-all">
                    <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-white transition-colors" />
                  </span>
                  <div>
                    <p className="text-xs text-muted-foreground font-mono tracking-wider mb-1">
                      {link.label.toUpperCase()}
                    </p>
                    <p className="text-foreground group-hover:text-orange-500 transition-colors">
                      {link.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-orange-500 transition-colors transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1 }}
        className="mt-32 pt-8 border-t border-border"
      >
        <div className="section-container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Kamil Rękas. Wszelkie prawa zastrzeżone.
            </p>
            <p className="text-sm font-mono">
              <span className="text-muted-foreground">czakiss</span>
              <span className="text-orange-500">.com</span>
            </p>
          </div>
        </div>
      </motion.footer>
    </section>
  );
};

export default ContactSection;
