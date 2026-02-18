"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    title: "Mastering Next.js Server Components",
    excerpt: "Deep dive into how server components work and how to leverage them for better performance and SEO.",
    date: "Feb 15, 2024",
    readTime: "8 min read",
    tag: "Next.js",
  },
  {
    title: "Modern Styling with Tailwind CSS",
    excerpt: "Why utility-first CSS is winning and how to build complex, maintainable design systems efficiently.",
    date: "Jan 28, 2024",
    readTime: "6 min read",
    tag: "CSS",
  },
  {
    title: "Framer Motion for Web Animations",
    excerpt: "A comprehensive guide to creating fluid, interactive animations that enhance the user experience.",
    date: "Jan 12, 2024",
    readTime: "10 min read",
    tag: "Animations",
  },
];

export function Blog() {
  return (
    <section id="blog" className="py-24 bg-secondary/5">
      <div className="container">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Articles</h2>
          <div className="h-1.5 w-20 bg-primary rounded-full mb-6" />
          <p className="max-w-2xl text-muted-foreground">
            Sharing my thoughts on web development, design systems, and the future of the frontend ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col p-8 rounded-2xl bg-background border border-border hover:border-primary/30 hover:shadow-xl transition-all group"
            >
              <div className="mb-4">
                <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-primary/10 text-primary border border-primary/20">
                  {post.tag}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{post.title}</h3>
              <p className="text-muted-foreground text-sm mb-8 flex-grow leading-relaxed">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {post.readTime}
                  </span>
                </div>
                <button className="text-primary hover:translate-x-1 transition-transform">
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
