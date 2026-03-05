import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Splash } from './components/Splash';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Achievements } from './components/Achievements';
import { Education } from './components/Education';
import { Mail, Github, Linkedin, MapPin, Phone } from 'lucide-react';
import resumeData from './data/resume.json';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="min-h-screen bg-[#020205] text-white selection:bg-blue-500/30">
      <AnimatePresence mode="wait">
        {showSplash ? (
          <Splash key="splash" onComplete={() => setShowSplash(false)} />
        ) : (
          <motion.main
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <AnimatedBackground />
            <Navbar />
            
            <Hero />
            
            <div className="container mx-auto">
              <Experience />
              <Achievements />
              <Projects />
              <Skills />
              <Education />
              
              {/* Additional Section for Languages & Extra */}
              <section className="py-24 px-6 max-w-5xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-2xl font-bold mb-6">Languages</h3>
                    <div className="flex flex-wrap gap-4">
                      {resumeData.languages.map((lang, i) => (
                        <div key={i} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/70">
                          {lang}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <h3 className="text-2xl font-bold mb-6">Contact Details</h3>
                    <div className="space-y-4 text-white/50">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-blue-500" />
                        {resumeData.basics.email}
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-blue-500" />
                        {resumeData.basics.phone}
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-blue-500" />
                        {resumeData.basics.location}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </section>
            </div>

            <footer className="py-12 px-6 border-t border-white/5 text-center text-white/20 text-sm">
              <p>© {new Date().getFullYear()} {resumeData.basics.name}. Built with precision.</p>
            </footer>

            {/* Scroll Progress Indicator */}
            <motion.div
              className="fixed top-0 left-0 right-0 h-1 bg-blue-500 z-50 origin-left"
              style={{ scaleX: 0 }} // This would normally be tied to scroll progress
            />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
