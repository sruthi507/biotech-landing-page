import NavLink from '../ui/NavLink'

const Footer = () => {
  return (
    <footer className="theme-transition border-t border-theme-subtle bg-theme py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-8">
        <div className="flex items-center gap-2">
          <span className="font-display text-lg font-bold text-theme">
            Helix<span className="text-teal-400">Nova</span>
          </span>
          <span className="text-sm text-theme-subtle">Biosciences</span>
        </div>
        <p className="text-center text-sm text-theme-subtle">
          © {new Date().getFullYear()} HelixNova Biosciences. Advancing the future of medicine.
        </p>
        <nav aria-label="Footer navigation">
          <ul className="flex gap-6 text-sm text-theme-subtle">
            <li>
              <NavLink href="#about" className="transition-colors hover:text-teal-400">
                About
              </NavLink>
            </li>
            <li>
              <NavLink href="#technology" className="transition-colors hover:text-teal-400">
                Technology
              </NavLink>
            </li>
            <li>
              <NavLink href="#contact" className="transition-colors hover:text-teal-400">
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
