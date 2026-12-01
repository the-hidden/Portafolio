/**
 * ÚNICO archivo que necesitas editar para poner tu contenido.
 * Busca los textos entre [CORCHETES] y los que dicen TU-USUARIO.
 * (El título de la pestaña se cambia aparte, en index.html.)
 */

export const profile = {
  name: '[TU NOMBRE]',
  role: '[TU ROL, p. ej. Desarrollador Frontend]',
  bio: '[Breve bio: quién eres, qué construyes y qué te interesa. Dos o tres frases bastan.]',
  location: '[Ciudad, País]',
  // Coloca tu foto en public/images/ y escribe aquí su ruta (sin "/" inicial)
  photo: 'images/avatar.svg',
  skills: ['React', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS', 'Git'],
}

// Cada "id" debe coincidir con el id de su <section>
export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
]

// Para añadir un proyecto, copia un bloque. Deja demoUrl o repoUrl en '' para ocultar ese botón.
export const projects = [
  {
    id: 'proyecto-1',
    title: '[Nombre del proyecto 1]',
    description: '[Qué problema resuelve, para quién es y cuál fue tu aporte.]',
    image: 'images/proyecto-1.svg',
    demoUrl: 'https://TU-USUARIO.github.io/proyecto-1',
    repoUrl: 'https://github.com/TU-USUARIO/proyecto-1',
    technologies: ['React', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'proyecto-2',
    title: '[Nombre del proyecto 2]',
    description: '[Qué problema resuelve, para quién es y cuál fue tu aporte.]',
    image: 'images/proyecto-2.svg',
    demoUrl: 'https://TU-USUARIO.github.io/proyecto-2',
    repoUrl: 'https://github.com/TU-USUARIO/proyecto-2',
    technologies: ['JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'proyecto-3',
    title: '[Nombre del proyecto 3]',
    description: '[Qué problema resuelve, para quién es y cuál fue tu aporte.]',
    image: 'images/proyecto-3.svg',
    demoUrl: '',
    repoUrl: 'https://github.com/TU-USUARIO/proyecto-3',
    technologies: ['React', 'API REST'],
  },
]

export const contact = {
  message: '[Mensaje breve, p. ej. ¿Tienes un proyecto en mente? Escríbeme.]',
  email: 'tu-correo@ejemplo.com',
  // Elimina las redes que no uses
  socials: [
    { label: 'GitHub', url: 'https://github.com/TU-USUARIO' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/TU-USUARIO' },
    { label: 'X', url: 'https://x.com/TU-USUARIO' },
  ],
}
