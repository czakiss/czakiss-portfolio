import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Calendar, Briefcase } from "lucide-react";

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
    company: "NASK",
    location: "Warszawa",
    date: "2023 — Obecnie",
    points: [
      "Projektowanie i implementacja interfejsów użytkownika w oparciu o React/Next.js z naciskiem na wydajność, dostępność i zgodność ze standardami WCAG.",
      "Integracja aplikacji frontendowych z usługami poprzez API (REST/GraphQL), w tym przygotowywanie warstwy komunikacji, obsługa błędów oraz zapewnienie bezpieczeństwa danych.",
      "Współpraca z zespołami backendowymi, analitykami i UX/UI przy tworzeniu architektury rozwiązania, planowaniu sprintów oraz ustalaniu priorytetów funkcjonalności.",
      "Utrzymanie i rozwój istniejących modułów, refaktoryzacja kodu oraz wdrażanie najlepszych praktyk w zakresie testów (unit/E2E) i CI/CD dla stabilnego procesu wdrożeń."
    ]
  },
  {
    title: "Junior Fullstack Developer",
    company: "Comarch",
    location: "Kraków",
    date: "2022 — 2023",
    points: [
      "Tworzenie i rozwijanie modułów systemu GIS z wykorzystaniem biblioteki OpenLayers.",
      "Implementacja warstwy frontendowej w React, w tym map, widoków analitycznych i komponentów interfejsu.",
      "Praca nad backendem w Javie z użyciem Hibernate – tworzenie endpointów, logiki biznesowej oraz integracji z bazą danych.",
      "Współpraca z zespołem przy projektowaniu funkcjonalności, analizie danych przestrzennych oraz optymalizacji działania aplikacji."
    ],
  },
  {
    title: "Web Designer & Developer",
    company: "WEBimpuls.pl",
    location: "Tarnów",
    date: "2021",
    points: [
      "Tworzenie i wdrażanie szablonów stron internetowych zgodnych z zasadami SEO oraz wymaganiami dostępności WCAG 2.1.",
      "Rozwój i utrzymanie autorskiego systemu CMS opartego na Symfony, w tym rozbudowa modułów i optymalizacja wydajności.",
      "Projektowanie intuicyjnych interfejsów użytkownika w Adobe XD z uwzględnieniem zasad użyteczności i responsywności.",
      "Przygotowanie oraz implementacja kompletnej identyfikacji wizualnej dla serwisów — od makiet po gotowe wdrożenie."
    ]
  },
];

const ExperienceSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative overflow-hidden" id="experience" ref={containerRef}>
      {/* Background gradient decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-orange-500/30 via-orange-600/10 to-transparent blur-3xl" />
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
            DOŚWIADCZENIE
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Moja{" "}
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
              ścieżka
            </span>
            <br />
            kariery
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500 via-amber-500 to-orange-600"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ originY: 0 }}
          />

          {/* Experience items */}
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.2 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <motion.div 
                  className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1, x: "-50%" } : {x: "-50%"}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.2 }}
                >
                  <div className="relative">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg shadow-orange-500/30" />
                    <motion.div 
                      className="absolute inset-0 rounded-full bg-orange-500"
                      animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>

                {/* Content */}
                <div className={`flex-1 pl-20 md:pl-0 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="group bg-card border border-border rounded-2xl p-6 md:p-8 hover:border-orange-500/50 transition-colors duration-300 hover:shadow-xl hover:shadow-orange-500/10"
                  >
                    {/* Date badge */}
                    <motion.div 
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-orange-500/10 to-amber-500/10 border border-orange-500/20 mb-4 ${
                        index % 2 === 0 ? "md:ml-auto" : ""
                      }`}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Calendar className="w-3.5 h-3.5 text-orange-500" />
                      <span className="text-xs font-mono text-orange-500">{exp.date}</span>
                    </motion.div>

                    {/* Title & Company */}
                    <h3 className="text-xl md:text-2xl font-bold mb-2 group-hover:text-orange-500 transition-colors">
                      {exp.title}
                    </h3>
                    <div className={`flex flex-wrap items-center gap-4 text-muted-foreground mb-4 ${
                      index % 2 === 0 ? "md:justify-end" : ""
                    }`}>
                      <span className="flex items-center gap-1.5">
                        <Briefcase className="w-4 h-4" />
                        {exp.company}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                    </div>

                    {/* Points */}
                    <ul className={`space-y-2 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                      {exp.points.map((point, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ duration: 0.5, delay: 0.6 + index * 0.2 + i * 0.1 }}
                          className={`text-muted-foreground text-sm leading-relaxed flex items-start gap-2 ${
                            index % 2 === 0 ? "md:flex-row-reverse" : ""
                          }`}
                        >
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 mt-2 flex-shrink-0" />
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>

          {/* Timeline end decoration */}
          <motion.div 
            className="absolute left-8 md:left-1/2 -translate-x-1/2 bottom-0"
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1, x: "-50%" } : {x: "-50%"}}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-orange-500 to-amber-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
