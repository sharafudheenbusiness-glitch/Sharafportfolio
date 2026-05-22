import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { profile } from "../data/profile";

function Achievements() {
  return (
    <div className="container-width py-16 md:py-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="section-title">Achievements</h1>
        <p className="section-subtitle">
          Key milestones across IT solutions and digital brand growth.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {profile.achievements.map((item, index) => (
          <motion.article
            key={item.title}
            className="glass-card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -4 }}
          >
            <Trophy className="text-brand-400" size={22} />
            <h3 className="mt-4 text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default Achievements;
