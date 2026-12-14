# Portfolio de Francisco Fuentes

[![Deploy](https://github.com/francisss-s/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/francisss-s/portfolio/actions/workflows/deploy.yml)
[![CodeQL](https://github.com/francisss-s/portfolio/actions/workflows/codeql.yml/badge.svg)](https://github.com/francisss-s/portfolio/actions/workflows/codeql.yml)

Portafolio profesional de Francisco Fuentes, Full Stack Engineer. Presenta proyectos, decisiones técnicas, trayectoria y formación mediante una experiencia multipágina accesible y prerenderizada, con vitrales que acompañan la navegación y casos que se leen sobre papiro.

**Sitio:** [francisss-s.github.io/portfolio](https://francisss-s.github.io/portfolio/)

## Contenido

| Ruta | Descripción |
| --- | --- |
| `/` | Presentación, resumen para RR. HH., experiencia y proyectos destacados |
| `/proyectos` | Índice filtrable de los diez relatos con su contexto y estado |
| `/proyectos/:slug` | Casos personales y colaborativos |
| `/trayectoria` | Experiencia laboral, estudios y certificación |
| `/trayectoria/:slug` | Casos laborales, uno por empresa (MARCOR, CyD, West) |
| `/perfil` | Forma de trabajar e intereses |
| `/contacto` | LinkedIn y GitHub |

Las rutas antiguas de proyectos redirigen a su caso equivalente.

## Stack

- Astro 7 con salida estática y View Transitions (`ClientRouter`).
- TypeScript estricto; JavaScript de cliente mínimo y sin frameworks de UI.
- Estilos con alcance por componente y custom properties como tokens.
- Imágenes optimizadas con `astro:assets` y sharp.
- Vitest con la Container API de Astro, jsdom y axe-core.
- ESLint con `typescript-eslint` y `eslint-plugin-astro`.
- GitHub Pages para publicación estática.

## Desarrollo local

Requiere Node.js 26 (por ejemplo con nvm: `nvm install 26`) y pnpm 11.25.0.

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

El servidor de desarrollo queda en http://localhost:4321/.

## Comandos

| Comando | Propósito |
| --- | --- |
| `pnpm run dev` | Iniciar el entorno de desarrollo |
| `pnpm run typecheck` | Comprobar TypeScript y componentes `.astro` |
| `pnpm run lint` | Ejecutar ESLint sobre el repositorio |
| `pnpm run test` | Ejecutar las pruebas con Vitest |
| `pnpm run build` | Generar el sitio estático en `dist/` |
| `pnpm run preview` | Servir el build localmente |

## Arquitectura

```text
app/
|- assets/               Vitrales, papiro y marca (originales en figcraft/)
|- content/              Contenido profesional tipado
|- design-system/        Tokens y estilos globales
|- features/             Secciones de Inicio, Proyectos, casos y páginas de lectura
|- layouts/              Documento, cabecera, pie y scripts compartidos
|- lib/                  Utilidades (enlaces bajo el base de Pages)
|- pages/                Rutas de Astro
|- test/                 Render y accesibilidad de páginas
`- ui/                   Vitral, papiro y layout de lectura
```

Todas las rutas se prerenderizan durante el build. En GitHub Actions, `BASE_PATH` se obtiene desde la configuración de Pages para publicar bajo `/portfolio/`; el desarrollo local usa `/`.

## Buscadores

El build publica `sitemap.xml`, URL canónicas con barra final, vista previa para compartir (`public/og-image.jpg`, generada desde `scripts/og-image.html`) y los datos de Francisco como `Person` de schema.org en Inicio. La 404 no se indexa.

Como el sitio vive bajo `/portfolio/`, los buscadores no leen un `robots.txt` propio. Para que Google descubra las páginas:

1. Registrar la propiedad `https://francisss-s.github.io/portfolio/` en Google Search Console. La verificación usa el archivo `public/googled2a02cfc792ae8ad.html`: no lo borres, porque Google lo vuelve a revisar. El workflow de despliegue falla si falta.
2. Enviar el sitemap `https://francisss-s.github.io/portfolio/sitemap.xml`.

## Calidad y seguridad

Cada cambio hacia `main` ejecuta typecheck, pruebas, ESLint, build y validación del artefacto antes del despliegue. CodeQL analiza JavaScript y TypeScript en un workflow independiente, mientras Dependabot revisa semanalmente las dependencias npm y las GitHub Actions.

Las decisiones de producto y diseño están documentadas en [DESIGN.md](./DESIGN.md), y las reglas de contribución asistida y calidad se encuentran en [AGENTS.md](./AGENTS.md).
