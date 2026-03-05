import React from "react";
import { motion } from "motion/react";
import { Trophy, Code, Cloud, Award, ExternalLink } from "lucide-react";
import resumeData from "../data/resume.json";

const iconMap: Record<string, any> = {
  Codeforces: Code,
  LeetCode: Award,
  "NPTEL Cloud Computing": Cloud,
};

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Achievements
          </h2>

          <p className="text-white/40 max-w-xl mx-auto">
            Measurable impact and recognition in competitive programming and
            technical certifications.
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {resumeData.achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.title] || Trophy;
            const isClickable = !!achievement.link;

            return (
              <motion.a
                key={index}
                href={achievement.link || "#"}
                target={isClickable ? "_blank" : undefined}
                rel={isClickable ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-blue-500/30 transition-all duration-500 block cursor-pointer"
              >
                {/* Large background icon */}
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Icon className="w-24 h-24" />
                </div>

                {/* Small icon */}
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20">
                  <Icon className="w-6 h-6 text-blue-500" />
                </div>

                {/* Title */}
                <div className="flex items-center gap-2 mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {achievement.title}
                  </h3>

                  {isClickable && (
                    <ExternalLink className="w-4 h-4 text-white/30 group-hover:text-blue-400" />
                  )}
                </div>

                {/* Description */}
                <p className="text-white/50 text-sm leading-relaxed">
                  {achievement.description}
                </p>
              </motion.a>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-8 rounded-3xl border border-white/5 bg-gradient-to-r from-blue-500/5 to-transparent"
        >
          <h4 className="text-sm font-mono text-blue-400 uppercase tracking-widest mb-6">
            Certifications
          </h4>

          <div className="flex flex-wrap gap-4">
            {resumeData.certifications.map((cert, i) => (
              <div
                key={i}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm flex items-center gap-2"
              >
                <Award className="w-4 h-4 text-blue-500/50" />
                {cert}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
