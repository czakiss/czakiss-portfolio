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
    <section className="py-32 relative" id="contact" ref={containerRef}>
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="font-mono text-xs text-muted-foreground tracking-widest">
            03 / KONTAKT
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">
            Porozmawiajmy<br />
            <span className="text-muted-foreground">o współpracy</span>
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
                className="magnetic-btn bg-foreground text-background hover:bg-foreground border-0 rounded-full px-8 py-6 text-base font-medium"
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
                className="rounded-full px-8 py-6 text-base border-border hover:bg-foreground hover:text-background hover:border-foreground transition-all"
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
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span>Polska / Remote</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4" />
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
                className="group flex items-center justify-between py-6 border-b border-border hover:border-foreground transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:bg-foreground group-hover:border-foreground transition-all">
                    <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-background transition-colors" />
                  </span>
                  <div>
                    <p className="text-xs text-muted-foreground font-mono tracking-wider mb-1">
                      {link.label.toUpperCase()}
                    </p>
                    <p className="text-foreground group-hover:text-muted-foreground transition-colors">
                      {link.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors transform group-hover:translate-x-1 group-hover:-translate-y-1" />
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
            <p className="text-sm font-mono text-muted-foreground">
              czakiss.com
            </p>
          </div>
        </div>
      </motion.footer>
    </section>
  );
};

export default ContactSection;
