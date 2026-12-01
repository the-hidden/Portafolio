import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/portfolio.js'
import { useActiveSection } from '../hooks/useActiveSection.js'

// Fuera del componente para que la referencia no cambie en cada render
const sectionIds = navLinks.map((link) => link.id)

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const activeId = useActiveSection(sectionIds)

  // Cierra el menú móvil con la tecla Escape
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (event) => event.key === 'Escape' && setIsOpen(false)
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen])

  const linkClass = (id) =>
    `block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      activeId === id
        ? 'bg-brand-50 text-brand-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  const renderLinks = () =>
    navLinks.map((link) => (
      <li key={link.id}>
        <a
          href={`#${link.id}`}
          className={linkClass(link.id)}
          aria-current={activeId === link.id ? 'location' : undefined}
          onClick={() => setIsOpen(false)}
        >
          {link.label}
        </a>
      </li>
    ))

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav aria-label="Principal" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#inicio" className="truncate text-lg font-bold text-slate-900">
            {profile.name}
          </a>

          {/* Menú de tablet y escritorio */}
          <ul className="hidden gap-1 md:flex">{renderLinks()}</ul>

          {/* Botón del menú móvil */}
          <button
            type="button"
            className="rounded-md p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            aria-expanded={isOpen}
            aria-controls="menu-movil"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setIsOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d={isOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
            </svg>
          </button>
        </div>

        <ul id="menu-movil" className={`space-y-1 pb-3 md:hidden ${isOpen ? 'block' : 'hidden'}`}>
          {renderLinks()}
        </ul>
      </nav>
    </header>
  )
}
