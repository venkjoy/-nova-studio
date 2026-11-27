export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex w-[min(100%-40px,1200px)] flex-col items-start justify-between gap-5 py-8 text-sm text-mist md:flex-row md:items-center">
        <a href="#home" className="font-display text-xl font-extrabold tracking-tight text-cream">
          NOVA<span className="text-flame">®</span>
        </a>
        <span>© {new Date().getFullYear()} NOVA Creative Digital Studio</span>
        <nav aria-label="Footer navigation" className="flex gap-6">
          <a href="#services" className="transition-colors hover:text-flame">Services</a>
          <a href="#work" className="transition-colors hover:text-flame">Work</a>
          <a href="#contact" className="transition-colors hover:text-flame">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
