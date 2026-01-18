import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Calendar, ArrowUpRight } from "lucide-react";

interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  date: string;
  points: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "Fullstack Developer",
    company: "Programista",
    location: "Warszawa",
    date: "2023 — Obecnie",
    points: [
      "Tworzenie i utrzymanie 6+ aplikacji webowych w React i Next.js",
      "Architektura rozwiązań i prowadzenie zespołu w 3 projektach",
      "Rekrutacja techniczna developerów Mid/Senior",
    ],
  },
  {
    title: "Junior Fullstack Developer",
    company: "Młodszy Programista",
    location: "Kraków",
    date: "2022 — 2023",
    points: [
      "System GIS z wykorzystaniem OpenLayers",
      "Frontend: React / Backend: Java, Hibernate",
    ],
  },
  {
    title: "Web Designer & Developer",
    company: "WEBimpuls.pl",
    location: "Tarnów",
    date: "2021",
    points: [
      "Szablony stron zgodne z SEO i WCAG 2.1",
      "Rozwój CMS w Symfony",
      "Projektowanie UI w Adobe XD",
    ],
  },
];

const ExperienceSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-32" id="experience" ref={containerRef}>
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="font-mono text-xs text-muted-foreground tracking-widest">
            01 / DOŚWIADCZENIE
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">
            Historia<br />
            <span className="text-muted-foreground">zawodowa</span>
          </h2>
        </motion.div>

        {/* Experience items */}
        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group border-t border-border py-12 cursor-pointer"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
                {/* Date & Location */}
                <div className="lg:col-span-3 flex flex-wrap lg:flex-col gap-4 lg:gap-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span className="font-mono">{exp.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Title */}
                <div className="lg:col-span-4">
                  <h3 className="text-2xl md:text-3xl font-semibold group-hover:text-muted-foreground transition-colors flex items-center gap-3">
                    {exp.title}
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      className="hidden group-hover:inline-block"
                    >
                      <ArrowUpRight className="w-6 h-6" />
                    </motion.span>
                  </h3>
                  <p className="text-muted-foreground mt-1">{exp.company}</p>
                </div>

                {/* Points */}
                <div className="lg:col-span-5">
                  <ul className="space-y-2">
                    {exp.points.map((point, i) => (
                      <li 
                        key={i} 
                        className="text-muted-foreground text-sm leading-relaxed flex gap-3"
                      >
                        <span className="text-foreground/30 mt-0.5">—</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
