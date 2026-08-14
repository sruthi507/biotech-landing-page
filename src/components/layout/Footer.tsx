export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-nova-950 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-8">
        <div className="flex items-center gap-2">
          <span className="font-display text-lg font-bold text-white">
            Helix<span className="text-teal-400">Nova</span>
          </span>
          <span className="text-sm text-slate-500">Biosciences</span>
        </div>
        <p className="text-center text-sm text-slate-500">
          © {new Date().getFullYear()} HelixNova Biosciences. Advancing the future of medicine.
        </p>
        <div className="flex gap-6 text-sm text-slate-500">
          <a href="#about" className="transition-colors hover:text-teal-400">
            About
          </a>
          <a href="#technology" className="transition-colors hover:text-teal-400">
            Technology
          </a>
          <a href="#contact" className="transition-colors hover:text-teal-400">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
