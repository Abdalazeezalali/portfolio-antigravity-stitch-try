"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "E-Commerce Dashboard",
    description: "A full-featured admin dashboard with real-time analytics, inventory management, and order tracking.",
    tech: ["React", "Next.js", "TypeScript", "Tailwind"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    live: "#",
    github: "#",
  },
  {
    title: "AI Writing Assistant",
    description: "Cloud-based editor with integrated AI for grammar correction, style suggestions, and content generation.",
    tech: ["Next.js", "OpenAI", "Tailwind", "Framer Motion"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    live: "#",
    github: "#",
  },
  {
    title: "Crypto Portfolio Tracker",
    description: "Real-time cryptocurrency tracking app with price alerts, portfolio analysis, and historical data charts.",
    tech: ["React", "TypeScript", "Chart.js", "Tailwind"],
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800",
    live: "#",
    github: "#",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="h-1.5 w-20 bg-primary rounded-full mb-6" />
          <p className="max-w-2xl text-muted-foreground">
            A selection of my recent work, ranging from complex web applications to interactive user interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-background rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a href={project.live} className="p-3 bg-white rounded-full text-black hover:bg-primary hover:text-white transition-colors cursor-pointer">
                    <ExternalLink size={20} />
                  </a>
                  <a href={project.github} className="p-3 bg-white rounded-full text-black hover:bg-primary hover:text-white transition-colors cursor-pointer">
                    <Github size={20} />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-accent text-accent-foreground border border-border">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-sm line-clamp-2 mb-6">
                  {project.description}
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <a href={project.live} className="text-sm font-semibold flex items-center gap-1.5 hover:text-primary transition-colors">
                    Live Demo <ExternalLink size={14} />
                  </a>
                  <a href={project.github} className="text-sm font-semibold flex items-center gap-1.5 hover:text-primary transition-colors">
                    Source <Github size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
