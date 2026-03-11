import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import SectionHeading from "@/components/SectionHeading";

const timeline = [
  {
    year: "2022 – Present",
    title: "Bachelor of Computer Application (BCA)",
    institution: "University of Amravati",
    description: "Currently pursuing BCA with a focus on software development, web technologies, and programming. Building strong foundations in databases, networking, and application development.",
    achievements: ["Active Learner", "Project-Based Learning"],
    icon: GraduationCap,
  },
  {
    year: "2020 – 2022",
    title: "Higher Secondary (12th Grade)",
    institution: "ABC Senior Secondary School",
    description: "Completed senior secondary education with a focus on Commerce and Computer Science.",
    achievements: ["Score: 92%", "Computer Science Enthusiast"],
    icon: Award,
  },
  {
    year: "2020",
    title: "Secondary School (10th Grade)",
    institution: "ABC School",
    description: "Completed secondary education with distinction, discovering a passion for mathematics and programming.",
    achievements: ["Score: 95%", "Best Student Award"],
    icon: Calendar,
  },
];

const EducationPage = () => {
  return (
    <PageTransition>
      <div className="page-container pt-24">
        <div className="max-w-4xl mx-auto section-padding relative z-10">
          <SectionHeading title="Education" subtitle="My academic journey and achievements." />

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent" />

            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`relative flex items-start mb-12 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1.5 mt-8 z-10 animate-glow" />

                {/* Card */}
                <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                  <div className="glass-card-hover rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-xs text-primary font-medium bg-primary/10 px-3 py-1 rounded-full">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="font-bold font-heading text-lg mb-1">{item.title}</h3>
                    <p className="text-sm text-secondary font-medium mb-2">{item.institution}</p>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{item.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {item.achievements.map((a) => (
                        <span key={a} className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground">
                          {a}
                        </span>
                      ))}
                    </div>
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

export default EducationPage;
