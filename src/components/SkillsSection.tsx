import {motion, useInView} from "framer-motion";
import {useRef} from "react";
import {Code2, Palette, Server, TestTube, Database, Cpu, Cloud, Sparkles} from "lucide-react";
import InteractiveCard from "@/components/ui/interactive-card.tsx";

interface Skill {
    name: string;
    level: number; // 0-100
}

interface SkillCategory {
    name: string;
    icon: React.ElementType;
    color: string;
    skills: Skill[];
}

const skillCategories: SkillCategory[] = [
    {
        name: "Frontend",
        icon: Code2,
        color: "from-orange-500 to-amber-500",
        skills: [
            {name: "React", level: 95},
            {name: "Next.js", level: 90},
            {name: "TypeScript", level: 88},
            {name: "GSAP", level: 88},
            {name: "Framer Motion", level: 80},
        ],
    },
    {
        name: "Styling",
        icon: Palette,
        color: "from-amber-500 to-yellow-500",
        skills: [
            {name: "Tailwind CSS", level: 95},
            {name: "Sass/SCSS", level: 85},
            {name: "Material UI", level: 80},
            {name: "Styled Components", level: 75},
        ],
    },
    {
        name: "Backend",
        icon: Server,
        color: "from-orange-600 to-orange-400",
        skills: [
            {name: "Node.js", level: 88},
            {name: "Express.js", level: 85},
            {name: "Spring Boot", level: 70},
            {name: "REST API", level: 90},
            {name: "GraphQL", level: 75},
        ],
    },
    {
        name: "Testing",
        icon: TestTube,
        color: "from-yellow-500 to-orange-500",
        skills: [
            {name: "Jest", level: 85},
            {name: "React Testing Library", level: 80},
            {name: "Cypress", level: 75},
        ],
    },
    {
        name: "Database",
        icon: Database,
        color: "from-amber-600 to-orange-500",
        skills: [
            {name: "PostgreSQL", level: 85},
            {name: "MySQL", level: 78},
        ],
    },
    {
        name: "DevOps",
        icon: Cloud,
        color: "from-orange-500 to-red-500",
        skills: [
            {name: "Docker", level: 80},
            {name: "CI/CD", level: 75},
            {name: "Git", level: 92},
        ],
    },
    {
        name: "Design",
        icon: Sparkles,
        color: "from-yellow-400 to-orange-500",
        skills: [
            {name: "Figma", level: 88},
            {name: "Adobe Ps, Ai, Xd", level: 75},
        ],
    },
    {
        name: "AI & Tools",
        icon: Cpu,
        color: "from-orange-400 to-amber-600",
        skills: [
            {name: "ChatGPT/AI", level: 90},
            {name: "WordPress", level: 80},
            {name: "TensorFlow", level: 25},
        ],
    },
];

const SkillsSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, {once: true, margin: "-100px"});

    return (
        <section className="py-32 relative overflow-hidden" id="skills" ref={containerRef}>
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] opacity-10 pointer-events-none">
                <div
                    className="absolute inset-0 bg-gradient-radial from-orange-500/40 via-amber-500/20 to-transparent blur-3xl"/>
            </div>

            <div className="section-container relative z-10">
                {/* Section header */}
                <motion.div
                    initial={{opacity: 0, y: 50}}
                    animate={isInView ? {opacity: 1, y: 0} : {}}
                    transition={{duration: 0.8}}
                    className="mb-20 text-center"
                >
                    <motion.span
                        className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30 text-sm font-mono text-orange-500 mb-6"
                        initial={{opacity: 0, scale: 0.8}}
                        animate={isInView ? {opacity: 1, scale: 1} : {}}
                        transition={{duration: 0.5}}
                    >
                        UMIEJĘTNOŚCI
                    </motion.span>
                    <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                        Moje{" "}
                        <span
                            className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
              technologie
            </span>
                    </h2>
                    <p className="text-muted-foreground text-lg mt-4 max-w-2xl mx-auto">
                        Narzędzia i technologie, z którymi pracuję na co dzień
                    </p>
                </motion.div>

                {/* Skills grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {skillCategories.map((category, categoryIndex) => (
                        <motion.div
                            key={category.name}
                            initial={{opacity: 0, y: 30}}
                            animate={isInView ? {opacity: 1, y: 0} : {}}
                            whileHover={{scale: 1.02, y: -5}}
                            transition={{type: "spring", stiffness: 200}}
                            className="flex"
                        >
                            <InteractiveCard
                                containerClassName="size-full"
                                rounded={"xl"}
                                className="size-full group bg-card border border-border p-6 hover:border-orange-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 w-full">
                                <div className="flex items-center gap-3 mb-6">
                                    <div
                                        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                                        <category.icon className="w-5 h-5 text-white"/>
                                    </div>
                                    <h3 className="font-semibold text-lg">{category.name}</h3>
                                </div>

                                {/* Skills list with progress */}
                                <div className="space-y-4">
                                    {category.skills.map((skill, skillIndex) => (
                                        <motion.div
                                            key={skill.name}
                                            initial={{opacity: 0, x: -20}}
                                            animate={isInView ? {opacity: 1, x: 0} : {}}
                                            transition={{
                                                duration: 0.4,
                                                delay: 0.3 + categoryIndex * 0.1 + skillIndex * 0.05
                                            }}
                                        >
                                            <div className="flex justify-between items-center mb-1.5">
                                              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                                                {skill.name}
                                              </span>
                                            </div>
                                            {/*<div className="h-1.5 bg-muted rounded-full overflow-hidden">*/}
                                            {/*    <motion.div*/}
                                            {/*        className={`h-full rounded-full bg-gradient-to-r ${category.color}`}*/}
                                            {/*        initial={{ width: 0 }}*/}
                                            {/*        animate={isInView ? { width: `${skill.level}%` } : {}}*/}
                                            {/*        transition={{*/}
                                            {/*            duration: 1,*/}
                                            {/*            delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.1,*/}
                                            {/*            ease: "easeOut"*/}
                                            {/*        }}*/}
                                            {/*    />*/}
                                            {/*</div>*/}
                                        </motion.div>
                                    ))}
                                </div>
                            </InteractiveCard>
                            {/* Category header */}

                        </motion.div>
                    ))}
                </div>

                {/* Language badge */}
                <motion.div
                    initial={{opacity: 0, y: 30}}
                    animate={isInView ? {opacity: 1, y: 0} : {}}
                    transition={{duration: 0.8, delay: 0.8}}
                    className="mt-16 flex flex-wrap justify-center gap-4"
                >
                    <InteractiveCard rounded={"full"}
                                     className="flex items-center gap-4 px-6 py-4 bg-card border border-border hover:border-orange-500/50 transition-all">
                        <span className="text-2xl">🇬🇧</span>
                        <div>
                            <span className="text-foreground font-medium">Angielski</span>
                            <span
                                className="ml-3 px-3 py-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold rounded-full">
                B2
              </span>
                        </div>
                    </InteractiveCard>


                    <InteractiveCard rounded={"full"}
                                     className="flex items-center gap-4 px-6 py-4 bg-card border border-border hover:border-orange-500/50 transition-all">
                        <span className="text-2xl">🇵🇱</span>
                        <div>
                            <span className="text-foreground font-medium">Polski</span>
                            <span
                                className="ml-3 px-3 py-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold rounded-full">
                Native
              </span>
                        </div>
                    </InteractiveCard>

                </motion.div>
            </div>
        </section>
    );
};

export default SkillsSection;
