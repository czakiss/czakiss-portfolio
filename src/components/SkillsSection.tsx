import { motion } from "framer-motion";

interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    name: "JavaScript",
    icon: "⚡",
    skills: ["React", "Next.js", "Redux", "React Query", "Node.js", "Jest", "React Testing Library", "Cypress", "Framer Motion", "GSAP", "OpenLayers"],
  },
  {
    name: "CSS3 & Styling",
    icon: "🎨",
    skills: ["Sass", "Less", "MUI", "Tailwind", "NextUI", "Bootstrap"],
  },
  {
    name: "UI & Graphic Design",
    icon: "✏️",
    skills: ["Figma", "Photoshop", "Adobe XD", "Illustrator", "After Effects"],
  },
  {
    name: "Bazy danych",
    icon: "🗄️",
    skills: ["MySQL", "PostgreSQL", "MS SQL", "SQLite", "MongoDB"],
  },
  {
    name: "Java",
    icon: "☕",
    skills: ["Spring Boot", "Hibernate"],
  },
  {
    name: "Inne technologie",
    icon: "🔧",
    skills: ["REST API", "GraphQL", "AWS", "GIT", "Docker", "PHP", "WordPress", "WooCommerce", "ChatGPT", "Midjourney", "TensorFlow", "Builder.IO"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const SkillsSection = () => {
  return (
    <section className="py-24 relative" id="skills">
      {/* Background effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="font-mono text-primary text-sm mb-2">// kompetencje</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Technologie i <span className="text-gradient">umiejętności</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-gradient-card rounded-xl p-6 border border-border hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <span key={i} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Language badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex justify-center"
        >
          <div className="glass rounded-full px-6 py-3 flex items-center gap-3">
            <span className="text-lg">🌍</span>
            <span className="text-muted-foreground">Angielski</span>
            <span className="bg-gradient-primary text-primary-foreground text-xs font-semibold px-2 py-1 rounded-full">
              B2
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
