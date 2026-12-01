# Portafolio (React + Vite + Tailwind CSS)

## Requisitos
- Node.js 20.19+ o 22.12+ (`node -v`), Git y una cuenta de GitHub.

## Estructura
```
portafolio/
├── public/                  # Archivos que se copian tal cual
│   ├── favicon.svg
│   └── images/              # Tu foto y las capturas
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Navegación y menú móvil
│   │   ├── Hero.jsx         # Presentación
│   │   ├── Projects.jsx     # Galería y filtros
│   │   ├── ProjectCard.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/portfolio.js    # TU CONTENIDO
│   ├── hooks/useActiveSection.js
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css            # Tailwind y color de acento
│   └── utils.js
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Probar en tu computadora
```bash
npm install
npm run dev
```
Abre la dirección que muestra la terminal (normalmente http://localhost:5173).

## Personalizar
1. Edita `src/data/portfolio.js`.
2. Cambia el título y la descripción en `index.html`.
3. Copia tu foto y tus capturas (idealmente 800×500) a `public/images/` y actualiza las rutas.
   Respeta mayúsculas y minúsculas: GitHub Pages las distingue.
4. Opcional: cambia el color en `src/index.css` y la letra de `public/favicon.svg`.

Tailwind CSS 4 se configura desde CSS: no necesitas `tailwind.config.js` ni PostCSS.

## Configuración de GitHub Pages
En `package.json`:
- `homepage`: la URL pública. Reemplaza `TU-USUARIO` y `NOMBRE-REPO`.
- `predeploy`: compila el proyecto; npm lo ejecuta solo antes de `deploy`.
- `deploy`: sube la carpeta `dist` a la rama `gh-pages`.

Nota: `homepage` es una convención de Create React App. Vite no la usa para las
rutas; de eso se encarga `base: './'` en `vite.config.js`.

## Publicar paso a paso
1. En GitHub, crea un repositorio **vacío** (sin README, .gitignore ni licencia).
   Con GitHub Free debe ser **público**.
2. Reemplaza `TU-USUARIO` y `NOMBRE-REPO` en `homepage`.
   Si el repositorio se llama `TU-USUARIO.github.io`, usa `https://TU-USUARIO.github.io`.
3. Dentro de la carpeta del proyecto, ejecuta:
   ```bash
   npm install
   npm run build
   npm run preview
   ```
   Revisa el sitio y detén la vista previa con Ctrl+C.
4. Sube el código fuente:
   ```bash
   git init
   git add .
   git commit -m "Portafolio inicial"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/NOMBRE-REPO.git
   git push -u origin main
   ```
   Si Git pide identificarte, configura `git config --global user.name "Tu Nombre"` y
   `git config --global user.email "tu-correo@ejemplo.com"`.
   Para el push por HTTPS, GitHub no acepta la contraseña de la cuenta: usa el inicio
   de sesión en el navegador o un token de acceso personal.
5. Publica:
   ```bash
   npm run deploy
   ```
   Espera el mensaje `Published`.
6. En GitHub: **Settings → Pages → Build and deployment**.
   En **Source** elige **Deploy from a branch**; rama `gh-pages`, carpeta `/ (root)`; **Save**.
7. Espera unos minutos y abre `https://TU-USUARIO.github.io/NOMBRE-REPO/`.

## Actualizar el sitio
```bash
git add .
git commit -m "Actualizo contenido"
git push        # guarda el código
npm run deploy  # actualiza el sitio publicado
```

## Problemas frecuentes
| Síntoma | Solución |
|---|---|
| Página 404 | Confirma que Pages usa la rama `gh-pages` y espera unos minutos. |
| Página en blanco | Verifica que Pages NO use `main` y que `base` siga siendo `'./'`. |
| No cargan imágenes | Revisa nombre, extensión y mayúsculas. En los datos usa `images/archivo.png`. |
| Cambios que no aparecen | Ejecuta `npm run deploy` y recarga con Ctrl+F5 (Cmd+Shift+R en Mac). |
| `vite` no se reconoce / error de Node | Actualiza Node y repite `npm install`. |

## Alternativa: Vercel o Netlify
Importa el repositorio desde su panel. Comando de build: `npm run build`.
Carpeta de salida: `dist`. No necesitas ejecutar `npm run deploy`.
