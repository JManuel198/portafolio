# Manuel Jauregui — Portafolio

Portafolio personal. Todos los proyectos se ven de un vistazo en la portada y cada uno tiene su propia página, que se puede compartir. Está diseñado primero para móvil.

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

## Agregar un proyecto

Cada proyecto es un archivo en [`src/content/projects/`](src/content/projects/). Copia uno parecido y cambia los datos. El nombre del archivo es su dirección: `coco-gifts.md` sale en `/proyectos/coco-gifts/`. Todos los campos están explicados en [`src/content.config.ts`](src/content.config.ts).

| Captura | Campo | Tamaño |
|---|---|---|
| Tarjeta de la portada | `covers` | 780×1248 (teléfono de 390×624). Con dos, la tarjeta ocupa el doble |
| Pantallas de teléfono | `screens` | 780×1688 (390×844) |
| Computadora | `desktop` | 16:10, de 1600 px o más |

## Marcas de otros

| `status` | Qué pasa |
|---|---|
| `propuesta` | Muestra "Propuesta no oficial" con su aviso, y la página pide a los buscadores que no la muestren |
| `autorizado` | Dice "Publicado con permiso". Úsalo solo con el permiso por escrito guardado |

- **Si un negocio pide el retiro:** pon `draft: true` y publica. Se van la tarjeta y la página. Las capturas siguen en este repositorio, que es público: bórralas también de `src/assets/projects/`, y quita la web de muestra.
- **El texto de la política** está en [`src/pages/uso-de-marcas.astro`](src/pages/uso-de-marcas.astro). El plazo de respuesta y la fecha, en `policy`, dentro de [`src/data/profile.ts`](src/data/profile.ts).
- **Al tomar capturas,** evita personajes o marcas de terceros.

Los datos personales también están en `src/data/profile.ts`.

## Contacto

- GitHub: [github.com/JManuel198](https://github.com/JManuel198)
- Correo: en la sección de contacto del sitio
