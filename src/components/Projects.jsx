import { motion } from "framer-motion";
import { profile } from "../data/profile";

function Projects() {
  return (
    <section className="container-width py-16">
      <h2 className="section-title">Companies</h2>
      <p className="section-subtitle">Organizations I currently manage and support.</p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {profile.projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="glass-card p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
          >
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-1 text-sm text-brand-300">{project.client}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
