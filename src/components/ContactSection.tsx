import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section className="py-24 relative" id="contact">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-mono text-primary text-sm mb-2">// kontakt</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Porozmawiajmy o <span className="text-gradient">współpracy</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10">
            Szukasz doświadczonego developera do swojego projektu? 
            Chętnie porozmawiam o możliwościach współpracy.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <Button asChild size="lg" className="bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold glow-primary">
              <a href="mailto:zekse00@gmail.com">
                <Send className="w-4 h-4 mr-2" />
                Napisz do mnie
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-border hover:border-primary hover:bg-primary/10">
              <a href="https://linkedin.com/in/rekaskamil" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 text-muted-foreground"
          >
            <a 
              href="tel:+48792706200" 
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>+48 792 706 200</span>
            </a>
            <a 
              href="mailto:zekse00@gmail.com" 
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>zekse00@gmail.com</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-24 pt-8 border-t border-border"
      >
        <div className="section-container text-center">
          <p className="text-sm text-muted-foreground font-mono">
            &lt;/&gt; z pasją przez <span className="text-primary">Kamil Rękas</span> © {new Date().getFullYear()}
          </p>
        </div>
      </motion.footer>
    </section>
  );
};

export default ContactSection;
