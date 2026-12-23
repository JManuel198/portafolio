# Manuel Jauregui — Portafolio

Portafolio para enseñar a clientes nuevos. La portada dice qué ofrezco y enseña los proyectos encendidos sobre fondo oscuro; cada uno tiene su propia página, que se puede compartir. Está diseñado primero para móvil.

**Demo en vivo:** [manueljauregui.vercel.app](https://manueljauregui.vercel.app/)

## Stack

- [Astro 7](https://astro.build) (sitio estático, sin JavaScript de framework en el cliente)
- [Tailwind CSS v4](https://tailwindcss.com)
- Schibsted Grotesk, servida desde el propio sitio con Fontsource
- Sistema visual **Escaparate**: fondo casi negro y neutro, un solo color de acción (lila) y la luz de cada marca detrás de sus pantallas. Tokens en [`src/styles/global.css`](src/styles/global.css)

## Textos y contacto

El titular, los pasos de "Cómo trabajo" y los datos de contacto están en [`src/data/profile.ts`](src/data/profile.ts). Al poner tu número en `whatsapp` (solo cifras, con el código del país), todos los botones de contacto pasan del correo a WhatsApp.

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

`pitch` es la frase de la tarjeta, `color` la luz de su marca y `stage` su lugar entre las cinco pantallas de arriba (3 es el centro).

| Captura | Campo | Tamaño |
|---|---|---|
| Tarjeta de la portada | `covers` | Dos pantallas de teléfono. La primera sale también arriba del todo |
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
