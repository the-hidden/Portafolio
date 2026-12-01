import { profile } from '../data/portfolio.js'
import { assetUrl } from '../utils.js'

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="titulo-inicio"
      className="scroll-mt-16 bg-linear-to-b from-brand-50 to-white"
    >
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 md:flex-row md:justify-between lg:px-8">
        <div className="max-w-2xl text-center md:text-left">
          <p className="font-semibold text-brand-700">{profile.role}</p>
          <h1 id="titulo-inicio" className="mt-2 text-4xl font-extrabold tracking-tight text-balance text-slate-900 sm:text-5xl lg:text-6xl">
            Hola, soy {profile.name}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">{profile.bio}</p>
          <p className="mt-2 text-sm text-slate-500">{profile.location}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
            <a href="#proyectos" className="rounded-lg bg-brand-600 px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-brand-700">
              Ver proyectos
            </a>
            <a href="#contacto" className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-center font-semibold text-slate-700 transition-colors hover:bg-slate-50">
              Contactarme
            </a>
          </div>

          <ul aria-label="Habilidades" className="mt-8 flex flex-wrap justify-center gap-2 md:justify-start">
            {profile.skills.map((skill) => (
              <li key={skill} className="rounded-full border border-brand-100 bg-white px-3 py-1 text-sm text-slate-600">
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <img
          src={assetUrl(profile.photo)}
          alt={`Foto de ${profile.name}`}
          width="288"
          height="288"
          className="size-40 shrink-0 rounded-full object-cover shadow-xl ring-4 ring-white sm:size-56 lg:size-72"
        />
      </div>
    </section>
  )
}
