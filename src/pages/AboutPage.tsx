import { motion } from "framer-motion";
import { Target, Heart, Lightbulb, Code } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import SectionHeading from "@/components/SectionHeading";

const cards = [
  {
    icon: Code,
    title: "Tech Enthusiast",
    description: "I love exploring new technologies and frameworks. From web development to algorithms, I'm always eager to learn and build.",
  },
  {
    icon: Target,
    title: "Goal-Oriented",
    description: "Driven by the desire to create meaningful software that solves real-world problems and makes a positive impact.",
  },
  {
    icon: Heart,
    title: "Passionate Learner",
    description: "Constantly expanding my knowledge through courses, projects, and hands-on experience in the ever-evolving tech landscape.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinker",
    description: "I approach challenges with creativity and an open mind, always looking for innovative solutions and fresh perspectives.",
  },
];

const AboutPage = () => {
  return (
    <PageTransition>
      <div className="page-container pt-24">
        <div className="max-w-6xl mx-auto section-padding relative z-10">
          <SectionHeading title="About Me" subtitle="Get to know who I am, what drives me, and where I'm headed." />

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Profile section */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-1 flex flex-col items-center"
            >
              <div className="w-48 h-48 rounded-2xl glass-card overflow-hidden mb-6 animate-glow">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <span className="text-6xl">👩‍💻</span>
                </div>
              </div>
              <h3 className="text-xl font-bold font-heading">Pallavi Kherdekar</h3>
              <p className="text-muted-foreground text-sm">BCA Student</p>
            </motion.div>

            {/* Bio */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2 glass-card rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold font-heading mb-4 gradient-text">Hello there! 👋</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm Pallavi Kherdekar, a dedicated BCA student with a strong passion for technology and software development.
                I enjoy solving real-world problems through code and am always eager to learn something new every day.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                My tech journey began with simple curiosity about how apps and websites work, and it quickly grew into
                a deep love for programming, web development, and building creative digital solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I'm not coding, you'll find me exploring new frameworks, reading tech blogs, working on personal projects,
                or brainstorming ideas for my next big build. I believe in continuous learning and making an impact through technology.
              </p>
            </motion.div>
          </div>

          {/* Info cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card-hover rounded-2xl p-6 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <card.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold font-heading mb-2">{card.title}</h4>
                <p className="text-sm text-muted-foreground">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default AboutPage;
