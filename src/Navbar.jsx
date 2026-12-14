

export default function Navbar({image}) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="flex items-center gap-3 rounded-lg focus:outline-none focus:ring-4 focus:ring-emerald-100"
          aria-label="Photo Gallery home"
        >
         
          <span className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            Pixel<span className="text-emerald-600">Gallery  </span> <span className="text-sm text-slate-500">Total ({image?.length || 0} images)</span>
          </span>
        </a>

        <ul className="flex items-center gap-1 sm:gap-2">
          <li>
            <a
              href="#home"
              className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 sm:px-4"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#gallery"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:px-4"
            >
              Gallery
            </a>
          </li>
          <li className="hidden sm:block">
            <a
              href="#about"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:px-4"
            >
              About
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}