import { motion } from "framer-motion";
import { Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "../data/profile";

function Contact() {
  return (
    <div className="container-width py-16 md:py-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="section-title">Contact</h1>
        <p className="section-subtitle">
          Get in touch for IT solutions, networking services, or digital marketing support.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <motion.form
          className="glass-card space-y-4 p-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <input
            type="text"
            placeholder="Your Name"
            className="w-full rounded-xl border border-white/15 bg-slate-900/50 px-4 py-3 text-sm outline-none transition focus:border-brand-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full rounded-xl border border-white/15 bg-slate-900/50 px-4 py-3 text-sm outline-none transition focus:border-brand-500"
          />
          <textarea
            rows={5}
            placeholder="Your Message"
            className="w-full rounded-xl border border-white/15 bg-slate-900/50 px-4 py-3 text-sm outline-none transition focus:border-brand-500"
          />
          <button type="button" className="btn-primary w-full">
            Send Message
          </button>
        </motion.form>

        <motion.div
          className="glass-card space-y-4 p-6"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <a
            className="flex items-center gap-3 text-slate-200 hover:text-brand-400"
            href={`mailto:${profile.email}`}
          >
            <Mail size={18} /> {profile.email}
          </a>
          <a
            className="flex items-center gap-3 text-slate-200 hover:text-brand-400"
            href={profile.phoneHref}
          >
            <Phone size={18} /> {profile.phone}
          </a>
          <a
            className="flex items-center gap-3 text-slate-200 hover:text-brand-400"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={18} /> LinkedIn Profile
          </a>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;
