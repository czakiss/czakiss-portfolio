import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface SkillCategory {
  name: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: ["React", "Next.js", "Redux", "React Query", "Framer Motion", "GSAP", "OpenLayers"],
  },
  {
    name: "Styling",
    skills: ["Tailwind", "Sass", "Less", "MUI", "NextUI", "Bootstrap"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Spring Boot", "Hibernate", "REST API", "GraphQL"],
  },
  {
    name: "Testing",
    skills: ["Jest", "React Testing Library", "Cypress"],
  },
  {
    name: "Database",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "MS SQL", "SQLite"],
  },
  {
    name: "Design",
    skills: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "After Effects"],
  },
  {
    name: "DevOps",
    skills: ["Docker", "AWS", "GIT", "PHP"],
  },
  {
    name: "AI & CMS",
    skills: ["ChatGPT", "Midjourney", "TensorFlow", "WordPress", "WooCommerce", "Builder.IO"],
  },
];

const SkillsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.02,
        delayChildren: 0.3,
      },
    },
  };

  const skillVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="py-32 relative" id="skills" ref={containerRef}>
      <div className="section-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span className="font-mono text-xs text-muted-foreground tracking-widest">
            02 / UMIEJĘTNOŚCI
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">
            Technologie<br />
            <span className="text-muted-foreground">& narzędzia</span>
          </h2>
        </motion.div>

        {/* Skills categories */}
        <div className="space-y-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-sm font-mono text-muted-foreground mb-6 tracking-wider">
                {category.name.toUpperCase()}
              </h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="flex flex-wrap gap-3"
              >
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    variants={skillVariants}
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: "hsl(0 0% 98%)",
                      color: "hsl(0 0% 3%)",
                    }}
                    className="skill-tag"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Language badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 pt-12 border-t border-border"
        >
          <div className="flex items-center gap-6">
            <span className="text-sm font-mono text-muted-foreground tracking-wider">
              JĘZYK
            </span>
            <div className="flex items-center gap-4">
              <span className="text-xl">🇬🇧</span>
              <span className="text-foreground">Angielski</span>
              <span className="px-3 py-1 bg-foreground text-background text-xs font-bold rounded-full">
                B2
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
