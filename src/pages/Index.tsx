import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Target, Heart, Lightbulb, Code, Code2, Database, Globe, Terminal, Palette, Smartphone, BookOpen, Music, Gamepad2, Camera, Bike, Pencil, GraduationCap, Award, Calendar, ExternalLink, Github, Linkedin, Twitter, Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import PageTransition from "@/components/PageTransition";
import SectionHeading from "@/components/SectionHeading";

// ─── About Data ───
const aboutCards = [
  { icon: Code, title: "Tech Enthusiast", description: "I love exploring new technologies and frameworks. From web development to algorithms, I'm always eager to learn and build." },
  { icon: Target, title: "Goal-Oriented", description: "Driven by the desire to create meaningful software that solves real-world problems and makes a positive impact." },
  { icon: Heart, title: "Passionate Learner", description: "Constantly expanding my knowledge through courses, projects, and hands-on experience in the ever-evolving tech landscape." },
  { icon: Lightbulb, title: "Creative Thinker", description: "I approach challenges with creativity and an open mind, always looking for innovative solutions and fresh perspectives." },
];

// ─── Skills Data ───
const skills = [
  { name: "HTML & CSS", level: 90, icon: Globe },
  { name: "JavaScript", level: 80, icon: Code2 },
  { name: "React", level: 70, icon: Code2 },
  { name: "C++", level: 75, icon: Terminal },
  { name: "Python", level: 65, icon: Terminal },
  { name: "SQL & Databases", level: 60, icon: Database },
  { name: "UI/UX Design", level: 55, icon: Palette },
  { name: "Mobile Dev", level: 45, icon: Smartphone },
];

const hobbies = [
  { name: "Reading", icon: BookOpen, color: "text-primary" },
  { name: "Coding", icon: Terminal, color: "text-secondary" },
  { name: "Music", icon: Music, color: "text-accent" },
  { name: "Gaming", icon: Gamepad2, color: "text-primary" },
  { name: "Photography", icon: Camera, color: "text-secondary" },
  { name: "Cycling", icon: Bike, color: "text-accent" },
  { name: "Drawing", icon: Pencil, color: "text-primary" },
  { name: "Design", icon: Palette, color: "text-secondary" },
];

// ─── Projects Data ───
const projects = [
  { title: "Personal Portfolio", description: "A modern portfolio website built with React, TypeScript, and Tailwind CSS featuring glassmorphism design and smooth animations.", tags: ["React", "TypeScript", "Tailwind"], gradient: "from-primary/20 to-secondary/20" },
  { title: "Task Manager App", description: "A full-featured task management application with drag-and-drop, categories, and real-time collaboration.", tags: ["React", "Node.js", "MongoDB"], gradient: "from-secondary/20 to-accent/20" },
  { title: "AI Agro", description: "An AI-powered agricultural application that helps farmers with crop monitoring, disease detection, and smart farming recommendations.", tags: ["Python", "AI/ML", "React"], gradient: "from-accent/20 to-primary/20" },
  { title: "AI Security Robot", description: "An intelligent security robot system using AI for real-time surveillance, threat detection, and automated alert mechanisms.", tags: ["Python", "IoT", "AI/ML"], gradient: "from-primary/20 to-accent/20" },
  { title: "Chat Application", description: "A real-time messaging app with user authentication, group chats, and message encryption.", tags: ["React", "Firebase", "WebSocket"], gradient: "from-secondary/20 to-primary/20" },
];

// ─── Education Data ───
const timeline = [
  { year: "Present", title: "Bachelor of Computer Application (BCA)", institution: "University of Amravati", description: "Currently pursuing BCA with a focus on software development, web technologies, and programming.", achievements: ["Active Learner", "Project-Based Learning"], icon: GraduationCap },
  { year: "Completed", title: "Higher Secondary (12th Grade)", institution: "ABC Senior Secondary School", description: "Completed senior secondary education with a focus on Commerce and Computer Science.", achievements: ["Computer Science Enthusiast"], icon: Award },
  { year: "Completed", title: "Secondary School (10th Grade)", institution: "ABC School", description: "Completed secondary education with distinction, discovering a passion for mathematics and programming.", achievements: ["Best Student Award"], icon: Calendar },
];

// ─── Contact Data ───
const contactInfo = [
  { icon: Mail, label: "Email", value: "shivdaskherdekar623@gmail.com", href: "mailto:shivdaskherdekar623@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 9922286833", href: "tel:+919922286833" },
  { icon: MapPin, label: "Location", value: "India", href: "#" },
];
const socials = [
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
];

// ─── Skill Bar Component ───
const SkillBar = ({ name, level, icon: Icon, index }: { name: string; level: number; icon: typeof Code2; index: number }) => (
  <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="glass-card rounded-xl p-4">
    <div className="flex items-center gap-3 mb-3">
      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center"><Icon className="w-4 h-4 text-primary" /></div>
      <span className="font-medium text-sm">{name}</span>
      <span className="ml-auto text-xs text-muted-foreground">{level}%</span>
    </div>
    <div className="h-2 rounded-full bg-muted overflow-hidden">
      <motion.div initial={{ width: 0 }} whileInView={{ width: `${level}%` }} viewport={{ once: true }} transition={{ delay: index * 0.08 + 0.3, duration: 0.8, ease: "easeOut" }} className="h-full rounded-full" style={{ background: "var(--gradient-primary)" }} />
    </div>
  </motion.div>
);

const HomePage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) { toast.error("Please fill in all fields."); return; }
    setSending(true);
    setTimeout(() => { toast.success("Message sent! Thank you for reaching out."); setFormData({ name: "", email: "", message: "" }); setSending(false); }, 1000);
  };

  return (
    <PageTransition>
      {/* ═══ HERO ═══ */}
      <section id="home" className="flex items-center justify-center min-h-screen relative">
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", bounce: 0.4 }} className="inline-flex items-center gap-2 glass-card rounded-full px-5 py-2 mb-8 text-sm text-muted-foreground">
            <Sparkles className="w-4 h-4 text-primary" />Welcome to my portfolio
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }} className="text-5xl sm:text-6xl md:text-8xl font-bold mb-6 font-heading">
            <span className="gradient-text">Pallavi Kherdekar</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="text-xl md:text-2xl text-muted-foreground mb-4">BCA Student | Aspiring Developer</motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
            Hi, I'm Pallavi! A passionate BCA student who loves turning ideas into reality through code. I thrive on learning new technologies, building creative projects, and growing every day as a developer.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#projects" className="gradient-btn inline-flex items-center gap-2 text-lg">Explore My Portfolio <ArrowRight className="w-5 h-5" /></a>
            <a href="#contact" className="glass-card px-6 py-3 rounded-lg font-semibold text-foreground hover:bg-card/80 transition-all duration-300 hover:border-primary/30">Get In Touch</a>
          </motion.div>
          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-primary/5 blur-3xl animate-float pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-secondary/5 blur-3xl animate-float-delayed pointer-events-none" />
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section id="about" className="max-w-6xl mx-auto section-padding relative z-10">
        <SectionHeading title="About Me" subtitle="Get to know who I am, what drives me, and where I'm headed." />
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="md:col-span-1 flex flex-col items-center">
            <div className="w-48 h-48 rounded-2xl glass-card overflow-hidden mb-6 animate-glow">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"><span className="text-6xl">👩‍💻</span></div>
            </div>
            <h3 className="text-xl font-bold font-heading">Pallavi Kherdekar</h3>
            <p className="text-muted-foreground text-sm">BCA Student</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="md:col-span-2 glass-card rounded-2xl p-8">
            <h3 className="text-2xl font-bold font-heading mb-4 gradient-text">Hello there! 👋</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">I'm Pallavi Kherdekar, a dedicated BCA student with a strong passion for technology and software development. I enjoy solving real-world problems through code and am always eager to learn something new every day.</p>
            <p className="text-muted-foreground leading-relaxed mb-4">My tech journey began with simple curiosity about how apps and websites work, and it quickly grew into a deep love for programming, web development, and building creative digital solutions.</p>
            <p className="text-muted-foreground leading-relaxed">When I'm not coding, you'll find me exploring new frameworks, reading tech blogs, working on personal projects, or brainstorming ideas for my next big build.</p>
          </motion.div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutCards.map((card, i) => (
            <motion.div key={card.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card-hover rounded-2xl p-6 text-center">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4"><card.icon className="w-6 h-6 text-primary" /></div>
              <h4 className="font-bold font-heading mb-2">{card.title}</h4>
              <p className="text-sm text-muted-foreground">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ SKILLS ═══ */}
      <section id="skills" className="max-w-6xl mx-auto section-padding relative z-10">
        <SectionHeading title="Skills & Hobbies" subtitle="Technologies I work with and things I enjoy doing." />
        <div className="mb-16">
          <h3 className="text-xl font-bold font-heading mb-6 gradient-text-accent inline-block">Technical Skills</h3>
          <div className="grid sm:grid-cols-2 gap-4">{skills.map((skill, i) => <SkillBar key={skill.name} {...skill} index={i} />)}</div>
        </div>
        <div>
          <h3 className="text-xl font-bold font-heading mb-6 gradient-text-accent inline-block">Hobbies & Interests</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {hobbies.map((hobby, i) => (
              <motion.div key={hobby.name} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} whileHover={{ scale: 1.05 }} className="glass-card-hover rounded-2xl p-6 text-center cursor-default">
                <hobby.icon className={`w-8 h-8 mx-auto mb-3 ${hobby.color}`} />
                <span className="text-sm font-medium">{hobby.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PROJECTS ═══ */}
      <section id="projects" className="max-w-6xl mx-auto section-padding relative z-10">
        <SectionHeading title="Projects" subtitle="A showcase of my academic and personal projects." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card-hover rounded-2xl overflow-hidden group">
              <div className={`h-44 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center"><span className="text-4xl opacity-50">🖥️</span></div>
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-300" />
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-8 h-8 rounded-lg glass-card flex items-center justify-center" aria-label="View source"><Github className="w-4 h-4" /></button>
                  <button className="w-8 h-8 rounded-lg glass-card flex items-center justify-center" aria-label="View live"><ExternalLink className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold font-heading text-lg mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">{tag}</span>)}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ EDUCATION ═══ */}
      <section id="education" className="max-w-4xl mx-auto section-padding relative z-10">
        <SectionHeading title="Education" subtitle="My academic journey and achievements." />
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent" />
          {timeline.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className={`relative flex items-start mb-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
              <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1.5 mt-8 z-10 animate-glow" />
              <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                <div className="glass-card-hover rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><item.icon className="w-5 h-5 text-primary" /></div>
                    <span className="text-xs text-primary font-medium bg-primary/10 px-3 py-1 rounded-full">{item.year}</span>
                  </div>
                  <h3 className="font-bold font-heading text-lg mb-1">{item.title}</h3>
                  <p className="text-sm text-secondary font-medium mb-2">{item.institution}</p>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{item.description}</p>
                  <div className="flex flex-wrap gap-2">{item.achievements.map((a) => <span key={a} className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground">{a}</span>)}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section id="contact" className="max-w-6xl mx-auto section-padding relative z-10">
        <SectionHeading title="Contact Me" subtitle="Let's connect! Feel free to reach out for collaborations or just a chat." />
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
            {contactInfo.map((item, i) => (
              <motion.a key={item.label} href={item.href} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card-hover rounded-2xl p-5 flex items-center gap-4 block">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0"><item.icon className="w-5 h-5 text-primary" /></div>
                <div><p className="text-sm text-muted-foreground">{item.label}</p><p className="font-medium">{item.value}</p></div>
              </motion.a>
            ))}
            <div className="flex gap-3 pt-4">
              {socials.map((s, i) => (
                <motion.a key={s.label} href={s.href} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.1 }} whileHover={{ scale: 1.1 }} className="w-12 h-12 rounded-xl glass-card-hover flex items-center justify-center" aria-label={s.label}>
                  <s.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="glass-card rounded-2xl p-8 space-y-5">
            <div><label htmlFor="name" className="block text-sm font-medium mb-2">Name</label><input id="name" type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="Your name" maxLength={100} /></div>
            <div><label htmlFor="email" className="block text-sm font-medium mb-2">Email</label><input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="your@email.com" maxLength={255} /></div>
            <div><label htmlFor="message" className="block text-sm font-medium mb-2">Message</label><textarea id="message" rows={5} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none" placeholder="Write your message..." maxLength={1000} /></div>
            <motion.button type="submit" disabled={sending} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="gradient-btn w-full flex items-center justify-center gap-2 disabled:opacity-50">{sending ? "Sending..." : "Send Message"} <Send className="w-4 h-4" /></motion.button>
          </motion.form>
        </div>
      </section>
    </PageTransition>
  );
};

export default HomePage;
