import { useState } from 'react'
import { projects } from '../data/portfolio.js'
import ProjectCard from './ProjectCard.jsx'

const ALL = 'Todos'
// Los filtros se generan solos a partir de las tecnologías de tus proyectos
const filters = [ALL, ...new Set(projects.flatMap((project) => project.technologies))]

export default function Projects() {
  const [filter, setFilter] = useState(ALL)

  const visible =
    filter === ALL ? projects : projects.filter((p) => p.technologies.includes(filter))

  return (
    <section id="proyectos" aria-labelledby="titulo-proyectos" className="scroll-mt-16 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="titulo-proyectos" className="text-3xl font-bold tracking-tight text-slate-900">
          Proyectos
        </h2>
        <p className="mt-2 text-slate-600">Una selección de mis páginas y proyectos.</p>

        <div role="group" aria-label="Filtrar por tecnología" className="mt-6 flex flex-wrap gap-2">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === name
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-slate-300 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        {/* 1 columna en móvil, 2 en tablet y 3 en escritorio */}
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
