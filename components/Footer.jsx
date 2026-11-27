
import { Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex w-[min(100%-40px,1200px)] flex-col items-start justify-between gap-5 py-8 text-sm text-mist md:flex-row md:items-center">

        {/* NOVA Logo */}
        <a
          href="#home"
          className="font-display text-xl font-extrabold tracking-tight text-cream"
        >
          NOVA<span className="text-flame">®</span>
        </a>

        {/* Copyright */}
        <span>
          © {new Date().getFullYear()} NOVA Creative Digital Studio
        </span>

        {/* Footer Navigation */}
        <nav aria-label="Footer navigation" className="flex gap-6">
          <a href="#services" className="transition-colors hover:text-flame">
            Services
          </a>

          <a href="#work" className="transition-colors hover:text-flame">
            Work
          </a>

          <a href="#contact" className="transition-colors hover:text-flame">
            Contact
          </a>
        </nav>

        {/* Social Media Links */}
        <div className="flex items-center gap-5">
          <a
            href="https://x.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            title="X (Twitter)"
            className="transition-colors hover:text-flame"
          >
            <Twitter size={19} strokeWidth={1.8} />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="transition-colors hover:text-flame"
          >
            <Linkedin size={19} strokeWidth={1.8} />
          </a>
          <a
  href="https://www.instagram.com/"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Instagram"
  className="transition-colors hover:text-flame"
>
  <Instagram size={19} strokeWidth={1.8} />
</a>
        </div>

      </div>
    </footer>
  );
}
