import { motion } from "framer-motion";
import { Code2, Database, Globe, Terminal, Palette, Smartphone, BookOpen, Music, Gamepad2, Camera, Bike, Coffee } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import SectionHeading from "@/components/SectionHeading";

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
  { name: "Drawing", icon: Palette, color: "text-primary" },
  { name: "Design", icon: Palette, color: "text-secondary" },
];

const SkillBar = ({ name, level, icon: Icon, index }: { name: string; level: number; icon: typeof Code2; index: number }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.08 }}
    className="glass-card rounded-xl p-4"
  >
    <div className="flex items-center gap-3 mb-3">
      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
        <Icon className="w-4 h-4 text-primary" />
      </div>
      <span className="font-medium text-sm">{name}</span>
      <span className="ml-auto text-xs text-muted-foreground">{level}%</span>
    </div>
    <div className="h-2 rounded-full bg-muted overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.08 + 0.3, duration: 0.8, ease: "easeOut" }}
        className="h-full rounded-full"
        style={{ background: "var(--gradient-primary)" }}
      />
    </div>
  </motion.div>
);

const SkillsPage = () => {
  return (
    <PageTransition>
      <div className="page-container pt-24">
        <div className="max-w-6xl mx-auto section-padding relative z-10">
          <SectionHeading title="Skills & Hobbies" subtitle="Technologies I work with and things I enjoy doing." />

          <div className="mb-16">
            <h3 className="text-xl font-bold font-heading mb-6 gradient-text-accent inline-block">Technical Skills</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {skills.map((skill, i) => (
                <SkillBar key={skill.name} {...skill} index={i} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold font-heading mb-6 gradient-text-accent inline-block">Hobbies & Interests</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {hobbies.map((hobby, i) => (
                <motion.div
                  key={hobby.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ scale: 1.05 }}
                  className="glass-card-hover rounded-2xl p-6 text-center cursor-default"
                >
                  <hobby.icon className={`w-8 h-8 mx-auto mb-3 ${hobby.color}`} />
                  <span className="text-sm font-medium">{hobby.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default SkillsPage;
