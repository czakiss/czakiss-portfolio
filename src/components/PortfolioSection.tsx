import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

import appDashboard from "@/assets/portfolio/app-dashboard.jpg";
import websiteEcommerce from "@/assets/portfolio/website-ecommerce.jpg";
import uxuiFitness from "@/assets/portfolio/uxui-fitness.jpg";
import websiteStartup from "@/assets/portfolio/website-startup.jpg";
import appTaskmanager from "@/assets/portfolio/app-taskmanager.jpg";
import websiteRestaurant from "@/assets/portfolio/website-restaurant.jpg";

type Category = "all" | "app" | "website" | "uxui";

interface Project {
  id: number;
  title: string;
  description: string;
  category: Exclude<Category, "all">;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Dashboard Analytics",
    description: "Aplikacja do analizy danych z wizualizacjami i raportami w czasie rzeczywistym.",
    category: "app",
    image: appDashboard,
    tags: ["React", "TypeScript", "Chart.js"],
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "E-commerce Store",
    description: "Nowoczesny sklep internetowy z płatnościami online i zarządzaniem produktami.",
    category: "website",
    image: websiteEcommerce,
    tags: ["Next.js", "Stripe", "Tailwind"],
    link: "#",
  },
  {
    id: 3,
    title: "Fitness App Design",
    description: "Kompletny projekt UX/UI aplikacji fitness z systemem śledzenia treningów.",
    category: "uxui",
    image: uxuiFitness,
    tags: ["Figma", "Prototyping", "User Research"],
    link: "#",
  },
  {
    id: 4,
    title: "Tech Startup Landing",
    description: "Landing page dla startupu technologicznego z nowoczesnym designem.",
    category: "website",
    image: websiteStartup,
    tags: ["React", "Framer Motion", "GSAP"],
    link: "#",
  },
  {
    id: 5,
    title: "Task Manager Pro",
    description: "Aplikacja do zarządzania projektami z widokiem Kanban i współpracą zespołową.",
    category: "app",
    image: appTaskmanager,
    tags: ["Vue.js", "Firebase", "Vuetify"],
    link: "#",
    github: "#",
  },
  {
    id: 6,
    title: "Restaurant Website",
    description: "Elegancka strona dla restauracji z systemem rezerwacji i menu online.",
    category: "website",
    image: websiteRestaurant,
    tags: ["WordPress", "PHP", "Custom Theme"],
    link: "#",
  },
];

const categories: { value: Category; label: string }[] = [
  { value: "all", label: "Wszystkie" },
  { value: "app", label: "Aplikacje" },
  { value: "website", label: "Strony WWW" },
  { value: "uxui", label: "UX/UI" },
];

const PortfolioSection = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("all");

  const filteredProjects = projects.filter(
    (project) => activeCategory === "all" || project.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-orange-500/40 via-amber-500/20 to-transparent blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <motion.span 
            className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30 text-sm font-mono text-orange-500 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            PORTFOLIO
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Moje{" "}
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
              projekty
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            Wybrane realizacje z ostatnich lat. Każdy projekt to unikalne wyzwanie
            i okazja do nauki nowych technologii.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.value
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30"
                  : "bg-muted text-muted-foreground hover:bg-orange-500/10 hover:text-orange-500"
              }`}
            >
              {category.label}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5 }}
                className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-orange-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Overlay links */}
                  <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-orange-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-mono bg-orange-500/10 text-orange-500 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
