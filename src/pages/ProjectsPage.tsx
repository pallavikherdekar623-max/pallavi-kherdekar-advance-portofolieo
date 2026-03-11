import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import SectionHeading from "@/components/SectionHeading";

const projects = [
  {
    title: "Personal Portfolio",
    description: "A modern portfolio website built with React, TypeScript, and Tailwind CSS featuring glassmorphism design and smooth animations.",
    tags: ["React", "TypeScript", "Tailwind"],
    gradient: "from-primary/20 to-secondary/20",
  },
  {
    title: "Task Manager App",
    description: "A full-featured task management application with drag-and-drop, categories, and real-time collaboration.",
    tags: ["React", "Node.js", "MongoDB"],
    gradient: "from-secondary/20 to-accent/20",
  },
  {
    title: "AI Agro",
    description: "An AI-powered agricultural application that helps farmers with crop monitoring, disease detection, and smart farming recommendations.",
    tags: ["Python", "AI/ML", "React"],
    gradient: "from-accent/20 to-primary/20",
  },
  {
    title: "AI Security Robot",
    description: "An intelligent security robot system using AI for real-time surveillance, threat detection, and automated alert mechanisms.",
    tags: ["Python", "IoT", "AI/ML"],
    gradient: "from-primary/20 to-accent/20",
  },
  {
    title: "Chat Application",
    description: "A real-time messaging app with user authentication, group chats, and message encryption.",
    tags: ["React", "Firebase", "WebSocket"],
    gradient: "from-secondary/20 to-primary/20",
  },
  {
    title: "Algorithm Visualizer",
    description: "An interactive tool to visualize sorting and pathfinding algorithms with step-by-step animation controls.",
    tags: ["C++", "React", "Canvas"],
    gradient: "from-accent/20 to-secondary/20",
  },
];

const ProjectsPage = () => {
  return (
    <PageTransition>
      <div className="page-container pt-24">
        <div className="max-w-6xl mx-auto section-padding relative z-10">
          <SectionHeading title="Projects" subtitle="A showcase of my academic and personal projects." />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card-hover rounded-2xl overflow-hidden group"
              >
                {/* Image placeholder */}
                <div className={`h-44 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl opacity-50">🖥️</span>
                  </div>
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-300" />
                  <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-8 h-8 rounded-lg glass-card flex items-center justify-center" aria-label="View source">
                      <Github className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-lg glass-card flex items-center justify-center" aria-label="View live">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold font-heading text-lg mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default ProjectsPage;
