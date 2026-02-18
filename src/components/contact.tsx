"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter, Send, CheckCircle2, Lock, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { sendEmail } from "@/app/actions/contact";
import { cn } from "@/lib/utils";

// Validation Schema
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export function Contact() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data: FormValues) => {
    setServerError(null);
    
    // Create FormData for Server Action
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("message", data.message);
    
    // Manually get honeypot from the form element
    const formElement = document.getElementById("contact-form") as HTMLFormElement;
    const hpValue = new FormData(formElement).get("hp_field");
    if (hpValue) formData.append("hp_field", hpValue);

    try {
      const result = await sendEmail(null, formData);
      if (result.success) {
        setIsSuccess(true);
        reset();
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        const errorMsg = typeof result.error === 'string' 
          ? result.error 
          : "Validation failed on server.";
        setServerError(errorMsg);
      }
    } catch (err) {
      setServerError("An unexpected error occurred.");
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] -z-10" />

      <div className="container">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          {/* Left Side: Content */}
          <div className="flex-1 w-full lg:max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                Let&apos;s build something <span className="text-primary italic">extraordinary</span> together.
              </h2>
              <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
                Currently available for selected freelance opportunities and open for full-time roles. 
                Drop a message and I&apos;ll get back to you within 24 hours.
              </p>

              <div className="space-y-6 mb-12">
                <a 
                  href="mailto:abd@example.com"
                  className="group flex items-center gap-6 p-6 rounded-2xl bg-card border border-border hover:border-primary/50 hover:bg-primary/5 transition-all shadow-sm cursor-pointer"
                >
                  <div className="p-4 rounded-xl bg-background border border-border group-hover:bg-primary group-hover:text-white transition-all">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Direct Email</p>
                    <p className="text-xl font-semibold">abd@example.com</p>
                  </div>
                </a>

                <div className="flex gap-4">
                  {[
                    { icon: <Github size={22} />, href: "#" },
                    { icon: <Linkedin size={22} />, href: "#" },
                    { icon: <Twitter size={22} />, href: "#" },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href={social.href}
                      className="p-4 rounded-xl bg-card border border-border hover:bg-primary/10 hover:border-primary/50 text-muted-foreground hover:text-primary transition-all shadow-sm cursor-pointer"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Form */}
          <div className="flex-1 w-full max-w-2xl mx-auto lg:mx-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative p-8 md:p-12 rounded-[2.5rem] bg-card/50 backdrop-blur-xl border border-border shadow-2xl"
            >
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="p-5 rounded-full bg-primary/10 text-primary mb-8"
                  >
                    <CheckCircle2 size={72} />
                  </motion.div>
                  <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                  <p className="text-lg text-muted-foreground max-w-xs">
                    Thank you, Abdulaziz. I&apos;ve sent you a confirmation email and will respond soon.
                  </p>
                </div>
              ) : (
                <form id="contact-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  {/* Honeypot Field */}
                  <div className="hidden">
                    <input name="hp_field" tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Your Name</label>
                      <input
                        {...register("name")}
                        placeholder="Abdulaziz"
                        className={cn(
                          "w-full px-6 py-4 rounded-2xl bg-background border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/5 outline-none transition-all placeholder:text-muted-foreground/30 text-lg",
                          errors.name && "border-destructive focus:border-destructive focus:ring-destructive/5"
                        )}
                      />
                      {errors.name && (
                        <p className="text-sm font-medium text-destructive ml-1 flex items-center gap-1">
                          <AlertCircle size={14} /> {errors.name.message}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-3">
                      <label className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Email Address</label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="abd@example.com"
                        className={cn(
                          "w-full px-6 py-4 rounded-2xl bg-background border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/5 outline-none transition-all placeholder:text-muted-foreground/30 text-lg",
                          errors.email && "border-destructive focus:border-destructive focus:ring-destructive/5"
                        )}
                      />
                      {errors.email && (
                        <p className="text-sm font-medium text-destructive ml-1 flex items-center gap-1">
                          <AlertCircle size={14} /> {errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Project Details</label>
                    <textarea
                      {...register("message")}
                      rows={5}
                      placeholder="Tell me about your project, goals, and timeline..."
                      className={cn(
                        "w-full px-6 py-4 rounded-2xl bg-background border border-border focus:border-primary/50 focus:ring-4 focus:ring-primary/5 outline-none transition-all resize-none placeholder:text-muted-foreground/30 text-lg",
                        errors.message && "border-destructive focus:border-destructive focus:ring-destructive/5"
                      )}
                    />
                    {errors.message && (
                      <p className="text-sm font-medium text-destructive ml-1 flex items-center gap-1">
                        <AlertCircle size={14} /> {errors.message.message}
                      </p>
                    )}
                  </div>

                  {serverError && (
                    <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-semibold flex items-center gap-2">
                      <AlertCircle size={18} /> {serverError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={cn(
                      "w-full flex items-center justify-center gap-3 py-5 bg-primary text-white rounded-2xl font-bold text-xl hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 active:scale-[0.98] group cursor-pointer",
                      isSubmitting && "opacity-80 cursor-not-allowed"
                    )}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <Send size={20} className={cn("transition-transform group-hover:translate-x-1 group-hover:-translate-y-1", isSubmitting ? "hidden" : "block")} />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs font-semibold uppercase tracking-widest pt-2">
                    <Lock size={12} />
                    Securely handled via Next.js Server Actions.
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
