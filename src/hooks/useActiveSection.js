import { useEffect, useState } from 'react'

/**
 * Devuelve el id de la sección visible para resaltarla en el menú.
 * "ids" debe ser una referencia estable (definida fuera del componente).
 */
export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const update = () => {
      // Al llegar al final se activa la última sección, aunque sea muy corta
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2

      // Última sección cuyo borde superior ya pasó el 40 % de la pantalla
      const current = ids.findLast((id) => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.4
      })

      setActiveId(atBottom ? ids.at(-1) : (current ?? ids[0]))
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return activeId
}
