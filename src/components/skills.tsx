"use client";

import { motion } from "framer-motion";
import { 
  Code2, 
  Terminal, 
  Wrench, 
  Layout, 
  Server, 
  Database,
  Cloud,
  FileCode
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: <Layout className="text-primary" size={24} />,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"],
  },
  {
    title: "Backend",
    icon: <Server className="text-primary" size={24} />,
    skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "Prisma", "REST APIs"],
  },
  {
    title: "Tools & DevOps",
    icon: <Wrench className="text-primary" size={24} />,
    skills: ["Git", "Docker", "Vercel", "AWS", "Jest", "CI/CD"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-primary/5">
      <div className="container">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Expertise</h2>
          <div className="h-1.5 w-20 bg-primary rounded-full mb-6" />
          <p className="max-w-2xl text-muted-foreground">
            I specialize in the modern web ecosystem, focusing on performance, scalability, and exceptional developer experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-muted/30 border border-border flex flex-col items-center text-center"
            >
              <div className="p-4 bg-background rounded-xl border border-border mb-6 shadow-sm">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold mb-6">{category.title}</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Proficiency Bar Visualization (Optional interactive element) */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 p-8 rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-secondary/5 hidden md:block"
        >
          <h4 className="text-lg font-bold mb-8 text-center italic opacity-80">Workflow Mastery</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Frontend", level: "95%" },
              { label: "UI/UX Architecture", level: "90%" },
              { label: "Full-Stack Integration", level: "85%" },
              { label: "Performance Audit", level: "88%" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  <span>{stat.label}</span>
                  <span>{stat.level}</span>
                </div>
                <div className="h-1.5 bg-background rounded-full overflow-hidden border border-border">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: stat.level }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-primary"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
