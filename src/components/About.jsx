import { motion } from "framer-motion";
import { profile } from "../data/profile";

function About() {
  const { about } = profile;

  return (
    <div className="container-width py-16 md:py-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="section-title">About Me</h1>
        <p className="section-subtitle mt-2 max-w-4xl">{about.intro}</p>
      </motion.div>

      <div className="mt-10 space-y-6">
        <motion.div
          className="glass-card p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-xl font-semibold text-brand-400">{about.eyetrack.title}</h2>
          <p className="mt-4 leading-relaxed text-slate-300">{about.eyetrack.text}</p>
        </motion.div>

        <motion.div
          className="glass-card p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-xl font-semibold text-brand-400">{about.brandLumeo.title}</h2>
          <p className="mt-4 leading-relaxed text-slate-300">{about.brandLumeo.text}</p>
        </motion.div>

        <motion.div
          className="glass-card p-6 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <p className="leading-relaxed text-slate-300">{about.closing}</p>
        </motion.div>
      </div>
    </div>
  );
}

export default About;
