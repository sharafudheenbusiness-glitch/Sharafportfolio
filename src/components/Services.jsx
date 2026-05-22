import { motion } from "framer-motion";
import { Globe, Network, Users } from "lucide-react";
import { profile } from "../data/profile";

const iconMap = {
  network: Network,
  marketing: Globe,
  operations: Users
};

function Services() {
  return (
    <section className="container-width py-16">
      <h2 className="section-title">Services</h2>
      <p className="section-subtitle max-w-4xl">{profile.services.intro}</p>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {profile.services.items.map((service, index) => {
          const Icon = iconMap[service.icon] || Network;
          return (
            <motion.article
              key={service.title}
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Icon className="text-brand-400" size={24} />
              <h3 className="mt-4 text-lg font-semibold text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{service.description}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default Services;
