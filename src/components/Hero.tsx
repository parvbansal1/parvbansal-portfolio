import React from "react";
import { motion } from "motion/react";
import { ArrowDown, Download, ExternalLink } from "lucide-react";
import resumeData from "../data/resume.json";

export const Hero: React.FC = () => {
  const { basics } = resumeData;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center max-w-4xl"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 mb-6 rounded-full border border-blue-500/20 bg-blue-500/5 backdrop-blur-sm"
        >
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
            Available for SDE Internships
          </span>
        </motion.div>

        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40">
          {basics.name.split(" ").map((word, i) => (
            <span key={i} className="inline-block mr-4">
              {word}
            </span>
          ))}
        </h1>

        <p className="text-lg md:text-xl text-blue-100/60 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
          {basics.summary}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() =>
              document
                .getElementById("experience")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group relative px-8 py-4 bg-blue-600 text-white rounded-full font-medium overflow-hidden transition-all hover:bg-blue-500"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            <span className="relative flex items-center gap-2">
              View Experience <ArrowDown className="w-4 h-4" />
            </span>
          </motion.button>

          <motion.a
            href="/resume_parv1.pdf"
            download="Parv_Bansal_Resume.pdf"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border border-white/10 bg-white/5 backdrop-blur-md text-white rounded-full font-medium hover:bg-white/10 transition-all flex items-center gap-2"
          >
            Download Resume <Download className="w-4 h-4" />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};
