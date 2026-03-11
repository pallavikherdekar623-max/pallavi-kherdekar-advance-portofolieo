import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import PageTransition from "@/components/PageTransition";

const HomePage = () => {
  return (
    <PageTransition>
      <div className="page-container flex items-center justify-center min-h-screen">
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", bounce: 0.4 }}
            className="inline-flex items-center gap-2 glass-card rounded-full px-5 py-2 mb-8 text-sm text-muted-foreground"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            Welcome to my portfolio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-5xl sm:text-6xl md:text-8xl font-bold mb-6 font-heading"
          >
            <span className="gradient-text">Pallavi Kherdekar</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-xl md:text-2xl text-muted-foreground mb-4"
          >
            BCA Student | Aspiring Developer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Hi, I'm Pallavi! A passionate BCA student who loves turning ideas into reality through code.
            I thrive on learning new technologies, building creative projects, and growing every day as a developer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/projects" className="gradient-btn inline-flex items-center gap-2 text-lg">
              Explore My Portfolio
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="glass-card px-6 py-3 rounded-lg font-semibold text-foreground hover:bg-card/80 transition-all duration-300 hover:border-primary/30"
            >
              Get In Touch
            </Link>
          </motion.div>

          {/* Floating orbs */}
          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-primary/5 blur-3xl animate-float pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-secondary/5 blur-3xl animate-float-delayed pointer-events-none" />
        </div>
      </div>
    </PageTransition>
  );
};

export default HomePage;
