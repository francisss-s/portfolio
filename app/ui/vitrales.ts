import type { ImageMetadata } from 'astro'
import rosetonInicio from '../assets/vitrales/roseton-inicio.webp'
import ventanalBalanceo from '../assets/vitrales/ventanal-balanceo.webp'
import ventanalContacto from '../assets/vitrales/ventanal-contacto.webp'
import ventanalCrocheser from '../assets/vitrales/ventanal-crocheser.webp'
import ventanalFichanet from '../assets/vitrales/ventanal-fichanet.webp'
import ventanalFlix from '../assets/vitrales/ventanal-flix.webp'
import ventanalLumoria from '../assets/vitrales/ventanal-lumoria.webp'
import ventanalMarcor from '../assets/vitrales/ventanal-marcor.webp'
import ventanalMercadito from '../assets/vitrales/ventanal-mercadito.webp'
import ventanalModernizacion from '../assets/vitrales/ventanal-modernizacion.webp'
import ventanalNava from '../assets/vitrales/ventanal-nava.webp'
import ventanalPerfil from '../assets/vitrales/ventanal-perfil.webp'
import ventanalProyectos from '../assets/vitrales/ventanal-proyectos.webp'
import ventanalTrayectoria from '../assets/vitrales/ventanal-trayectoria.webp'
import ventanalWest from '../assets/vitrales/ventanal-west.webp'

/**
 * Forma del vitral (SPEC-005 R4b). El rosetón es la identidad de Francisco (solo Inicio); el ventanal, páginas y casos.
 * Todos llegan con fondo transparente (scripts/preparar-vitral.mjs): ninguno se recorta.
 */
export type VitralForm = 'roseton' | 'ventanal'

interface VitralArt {
  src: ImageMetadata
  form: VitralForm
}

// La forma se tipa como VitralForm y no como literal, para que los consumidores manejen ambas.
const roseton = (src: ImageMetadata): VitralArt => ({ src, form: 'roseton' })
const ventanal = (src: ImageMetadata): VitralArt => ({ src, form: 'ventanal' })

// Los vitrales son decorativos: el texto de cada página transmite el contenido.
// Originales, prompts y revisión en figcraft/exploracion/ (vitrales-casos-prompts.md, vitrales-paginas-prompts.md).
export const vitrales = {
  // Páginas (R1, R4f): la figura de Francisco solo donde la página habla de él.
  inicio: roseton(rosetonInicio),
  proyectos: ventanal(ventanalProyectos),
  perfil: ventanal(ventanalPerfil),
  contacto: ventanal(ventanalContacto),
  trayectoria: ventanal(ventanalTrayectoria),
  // Serie laboral, de día, con el color de cada empresa (R4c, R4d).
  marcor: ventanal(ventanalMarcor),
  modernizacion: ventanal(ventanalModernizacion),
  west: ventanal(ventanalWest),
  // Serie personal, de noche (R4e).
  lumoria: ventanal(ventanalLumoria),
  flix: ventanal(ventanalFlix),
  nava: ventanal(ventanalNava),
  balanceo: ventanal(ventanalBalanceo),
  fichanet: ventanal(ventanalFichanet),
  crocheser: ventanal(ventanalCrocheser),
  mercadito: ventanal(ventanalMercadito),
}

export type ArtName = keyof typeof vitrales

/** Calidad WebP de todo vitral servido (SPEC-007 R6): el vidrio pintado no pierde detalle visible y pesa menos. */
export const vitralQuality = 70
