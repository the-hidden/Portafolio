import { profile } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900 py-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}. Todos los derechos reservados.
        </p>
        <a href="#inicio" className="hover:text-white">
          Volver arriba ↑
        </a>
      </div>
    </footer>
  )
}
