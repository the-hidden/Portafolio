import { contact } from '../data/portfolio.js'

export default function Contact() {
  return (
    <section id="contacto" aria-labelledby="titulo-contacto" className="scroll-mt-16 bg-slate-900 py-16 text-center sm:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <h2 id="titulo-contacto" className="text-3xl font-bold tracking-tight text-white">
          Contacto
        </h2>
        <p className="mt-3 text-slate-300">{contact.message}</p>

        {/* mailto no requiere servidor, así que funciona en hosting estático */}
        <a
          href={`mailto:${contact.email}`}
          className="mt-8 inline-block max-w-full rounded-lg bg-brand-600 px-6 py-3 font-semibold break-all text-white transition-colors hover:bg-brand-700"
        >
          {contact.email}
        </a>

        <ul aria-label="Redes sociales" className="mt-8 flex flex-wrap justify-center gap-3">
          {contact.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-brand-300 hover:text-white"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
