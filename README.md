# Manuel Jauregui — Portafolio

Portafolio personal con forma de **archivo de proyectos**: el trabajo aparece primero, se filtra por categoría y cada proyecto se despliega como una ficha técnica. Está diseñado primero para móvil.

**Demo en vivo:** [manueljauregui.vercel.app](https://manueljauregui.vercel.app/)

## Stack

- [Astro 7](https://astro.build) (sitio estático, sin JavaScript de framework en el cliente)
- [Tailwind CSS v4](https://tailwindcss.com)
- Space Grotesk (títulos), Inter (texto) y JetBrains Mono (datos), servidas desde el propio sitio con Fontsource
- Sistema visual **Plano**: tokens en [`src/styles/global.css`](src/styles/global.css), con tema claro y tema oscuro "Plano noche", en morado

## Correr localmente

Requiere Node 22.23 o superior (hay un `.nvmrc` con la versión 24).

```bash
nvm use
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Cómo agregar o quitar proyectos

Cada proyecto es un archivo Markdown en [`src/content/projects/`](src/content/projects/):

```md
---
title: Nombre del proyecto
order: 4                 # posición; define el número REF-04
kind: Web                # categoría del filtro (Web, Odoo…)
summary: Una o dos frases sobre qué es y para quién.
stack: [Astro, Tailwind]
status: publicado        # publicado | codigo-abierto | en-curso
demo: https://...        # opcional
repo: https://github.com/...   # opcional
image: ../../assets/projects/mi-captura.png
draft: false             # true lo oculta sin borrarlo
---
```

La captura va en [`src/assets/projects/`](src/assets/projects/), idealmente a 1920×1080. Astro la convierte a WebP en varios tamaños.

Los datos personales (presentación, ficha técnica, correo) están en [`src/data/profile.ts`](src/data/profile.ts).

## Estructura

```
src/
├── components/   SiteHeader, Archive, ArchiveRow, SpecTable, Button, ProfileContact
├── content/      proyectos (.md)
├── data/         perfil y etiquetas
├── layouts/      Layout (head, SEO, tema)
├── pages/        index.astro
└── styles/       global.css (tokens Plano + Tailwind)
```

## Contacto

- GitHub: [github.com/JManuel198](https://github.com/JManuel198)
- Correo: en la sección de contacto del sitio
