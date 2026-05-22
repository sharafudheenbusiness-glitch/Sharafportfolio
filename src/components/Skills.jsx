import { motion } from "framer-motion";
import { BriefcaseBusiness, Cpu } from "lucide-react";
import { profile } from "../data/profile";

function Skills() {
  return (
    <div className="container-width py-16 md:py-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="section-title">Skills</h1>
        <p className="section-subtitle">
          Core competencies across IT solutions, networking, and digital marketing.
        </p>
      </motion.div>

      <div className="mt-10">
        <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-brand-400">
          Technical & Operations
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.technicalSkills.map((skill, index) => (
            <motion.article
              key={skill}
              className="glass-card flex items-center gap-3 p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -4, boxShadow: "0 10px 30px rgba(37,99,235,0.22)" }}
            >
              <Cpu className="shrink-0 text-brand-400" size={18} />
              <p className="text-sm text-slate-200">{skill}</p>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-brand-400">
          Marketing & Business
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.professionalSkills.map((skill, index) => (
            <motion.article
              key={skill}
              className="glass-card flex items-center gap-3 p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ y: -4, boxShadow: "0 10px 30px rgba(37,99,235,0.22)" }}
            >
              <BriefcaseBusiness className="shrink-0 text-brand-400" size={18} />
              <p className="text-sm text-slate-200">{skill}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skills;
