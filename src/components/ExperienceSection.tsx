import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

interface ExperienceItem {
  title: string;
  location: string;
  date: string;
  points: string[];
}

const experiences: ExperienceItem[] = [
  {
    title: "Programista Fullstack Developer",
    location: "Warszawa",
    date: "Maj 2023 - Obecnie",
    points: [
      "Jako członek zespołu projektowego Agile, brałem czynny udział w tworzeniu i utrzymaniu ponad 6 stron/aplikacji internetowych w oparciu o React i Next.js",
      "Opracowałem architekturę rozwiązania i prowadziłem zespół w 3 projektach stron/aplikacji webowych",
      "Wspomagałem zespół rekrutacyjny jako rekruter techniczny w 2 procesach rekrutacyjnych developerów frontendowych na poziomie Mid / Senior",
    ],
  },
  {
    title: "Młodszy Programista Fullstack Developer",
    location: "Kraków",
    date: "Kwiecień 2022 - Maj 2023",
    points: [
      "Implementowałem system informacji geograficznej poprzez tworzenie komponentów wizardowych wykorzystując bibliotekę OpenLayers",
      "Wdrażałem nowe funkcjonalności systemu po stronie frontendu w oparciu o React, jak i po stronie backendu w oparciu o Java, Hibernate",
    ],
  },
  {
    title: "Staż jako Webmaster, Web Designer",
    location: "Tarnów",
    date: "Lipiec 2021 - Wrzesień 2021",
    points: [
      "Wdrażałem szablony stron internetowych dostosowując pod funkcjonalności autorskiego CMS i zachowując standardy SEO i WCAG 2.1",
      "Implementowałem nowe funkcjonalności do systemu CMS w oparciu o Symfony",
      "Projektowałem szablony dla stron internetowych wykorzystując Adobe XD",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section className="py-24" id="experience">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm mb-2">// doświadczenie</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Historia <span className="text-gradient">zawodowa</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[5px] top-2 bottom-2 w-px bg-border md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative pl-10 md:pl-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pr-12 md:ml-0" : "md:pl-12 md:ml-auto"
                }`}
              >
                {/* Timeline dot */}
                <div className={`absolute left-0 top-2 timeline-dot md:left-auto ${
                  index % 2 === 0 ? "md:-right-1.5" : "md:-left-1.5"
                }`} />

                {/* Card */}
                <div className="bg-gradient-card rounded-xl p-6 border border-border hover:border-primary/30 transition-colors">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {exp.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-primary" />
                      {exp.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-primary" />
                      {exp.date}
                    </span>
                  </div>

                  <ul className="space-y-2">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                        <span className="text-primary mt-1.5">▸</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
