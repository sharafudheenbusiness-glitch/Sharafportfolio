import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import { profile } from "../data/profile";

function Hero() {
  return (
    <section className="container-width py-20 md:py-28">
      <motion.div
        className="glass-card p-8 md:p-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="mb-4 inline-flex rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-brand-300">
          {profile.location}
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">
          Hi, I&apos;m {profile.shortName}
        </h1>

        <div className="mt-6 flex flex-wrap gap-2">
          {profile.headline.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-200 md:text-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-slate-300">{profile.heroIntro}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/about" className="btn-primary inline-flex items-center gap-2">
            About Me <ArrowRight size={16} />
          </Link>
          <Link to="/contact" className="btn-secondary">
            Contact Me
          </Link>
          <a href={profile.resumeFile} download className="btn-secondary inline-flex items-center gap-2">
            Download Resume <Download size={16} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
