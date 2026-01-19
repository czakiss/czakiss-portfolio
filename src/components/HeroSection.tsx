import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Mail, Phone, Linkedin } from "lucide-react";
import { useRef } from "react";
import profilePhoto from "@/assets/profile-photo.jpg";
import InteractiveCard from "@/components/ui/interactive-card.tsx";

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const letterVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.05,
        duration: 0.8,
        ease: [0.2, 0.65, 0.3, 0.9] as const,
      },
    }),
  };

  const firstName = "KAMIL";
  const lastName = "RĘKAS";

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center relative overflow-hidden pt-20"
    >
      {/* Background gradient */}
      <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-orange-500/50 via-amber-500/20 to-transparent blur-3xl" />
      </div>

      <motion.div style={{ y, opacity }} className="section-container relative z-10">
        <div className="grid lg:grid-cols-[1fr,auto] gap-12 items-center">
          <div>
            {/* Role badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
                <InteractiveCard rounded={"full"}>
                      <span className="inline-block px-4 py-2 text-sm text-muted-foreground font-mono tracking-wider uppercase">
            Fullstack Developer
            </span>
                </InteractiveCard>
            </motion.div>

            {/* Name - split text animation */}
            <div className="overflow-hidden mb-4">
              <div className="flex">
                {firstName.split("").map((letter, i) => (
                  <motion.span
                    key={`first-${i}`}
                    custom={i}
                    initial="hidden"
                    animate="visible"
                    variants={letterVariants}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none"
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="overflow-hidden mb-8">
              <div className="flex">
                {lastName.split("").map((letter, i) => (
                  <motion.span
                    key={`last-${i}`}
                    custom={i + firstName.length}
                    initial="hidden"
                    animate="visible"
                    variants={letterVariants}
                    className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-normal bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent"
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="max-w-xl text-muted-foreground text-lg md:text-xl leading-relaxed mb-12"
            >
              Specjalizuję się w <span className="text-orange-500 font-medium">React</span> i{" "}
              <span className="text-orange-500 font-medium">Node.js</span>. Tworzę nowoczesne aplikacje
              webowe z dbałością o każdy detal.
            </motion.p>
          </div>

          {/* Profile photo */}
          {/*<motion.div*/}
          {/*  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}*/}
          {/*  animate={{ opacity: 1, scale: 1, rotate: 0 }}*/}
          {/*  transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}*/}
          {/*  className="hidden lg:block"*/}
          {/*>*/}
          {/*  <div className="relative">*/}
          {/*    <div className="w-72 h-80 rounded-3xl overflow-hidden border-2 border-orange-500/30 shadow-2xl shadow-orange-500/20">*/}
          {/*      <img*/}
          {/*        src={profilePhoto}*/}
          {/*        alt="Kamil Rękas"*/}
          {/*        className="w-full h-full object-cover"*/}
          {/*      />*/}
          {/*    </div>*/}
          {/*    /!* Decorative elements *!/*/}
          {/*    <motion.div*/}
          {/*      className="absolute -top-4 -right-4 w-24 h-24 border-2 border-orange-500/30 rounded-2xl"*/}
          {/*      animate={{ rotate: [0, 5, 0] }}*/}
          {/*      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}*/}
          {/*    />*/}
          {/*    <motion.div*/}
          {/*      className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-orange-500/30 to-amber-500/30 rounded-xl"*/}
          {/*      animate={{ scale: [1, 1.1, 1] }}*/}
          {/*      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}*/}
          {/*    />*/}
          {/*  </div>*/}
          {/*</motion.div>*/}
        </div>

        {/* Contact links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="flex flex-wrap gap-6"
        >
          <a
            href="mailto:zekse00@gmail.com"
            className="group flex items-center gap-3 text-muted-foreground hover:text-orange-500 transition-colors"
          >
            <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:border-transparent transition-all">
              <Mail className="w-4 h-4 group-hover:text-white transition-colors" />
            </span>
            <span className="text-sm font-mono">zekse00@gmail.com</span>
          </a>

          <a
            href="tel:+48792706200"
            className="group flex items-center gap-3 text-muted-foreground hover:text-orange-500 transition-colors"
          >
            <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:border-transparent transition-all">
              <Phone className="w-4 h-4 group-hover:text-white transition-colors" />
            </span>
            <span className="text-sm font-mono">+48 792 706 200</span>
          </a>

          <a
            href="https://linkedin.com/in/rekaskamil"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 text-muted-foreground hover:text-orange-500 transition-colors"
          >
            <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-amber-500 group-hover:border-transparent transition-all">
              <Linkedin className="w-4 h-4 group-hover:text-white transition-colors" />
            </span>
            <span className="text-sm font-mono">LinkedIn</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 text-orange-500"
        >
          <span className="text-xs font-mono tracking-widest">SCROLL</span>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
