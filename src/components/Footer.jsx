import { Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "../data/profile";

function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="container-width flex flex-col items-center justify-between gap-4 text-center md:flex-row">
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="rounded-lg border border-white/15 p-2 text-slate-300 hover:text-brand-400"
          >
            <Mail size={16} />
          </a>
          <a
            href={profile.phoneHref}
            aria-label="Phone"
            className="rounded-lg border border-white/15 p-2 text-slate-300 hover:text-brand-400"
          >
            <Phone size={16} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-lg border border-white/15 p-2 text-slate-300 hover:text-brand-400"
          >
            <Linkedin size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
