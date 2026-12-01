import { assetUrl } from '../utils.js'

export default function ProjectCard({ project }) {
  const { title, description, image, demoUrl, repoUrl, technologies } = project

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <img
        src={assetUrl(image)}
        alt={`Captura de ${title}`}
        loading="lazy"
        width="800"
        height="500"
        className="aspect-16/10 h-auto w-full object-cover"
      />

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>

        <ul aria-label="Tecnologías usadas" className="mt-4 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <li key={tech} className="rounded-md bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700">
              {tech}
            </li>
          ))}
        </ul>

        {/* mt-auto alinea los botones al fondo de todas las tarjetas */}
        <div className="mt-auto flex flex-wrap gap-3 pt-5">
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver demo de ${title} (se abre en una pestaña nueva)`}
              className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Ver demo
            </a>
          )}
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver código de ${title} (se abre en una pestaña nueva)`}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Ver código
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
