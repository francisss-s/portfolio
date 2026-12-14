# SPEC-005 — Vitrales con sentido

**Estado:** Approved  
**Aprobación:** 2026-12-13. Francisco aprobó la propuesta («sii, dásela a Codex sin problema»): las tres reglas, las escenas por caso y la generación con Codex, empezando por el piloto.  
**Revisión:** 2026-12-13. Tras ver el primer piloto (`vitral-caso-marcor-v1`, `vitral-caso-balanceo-v1`), Francisco eligió la forma mixta (opción C: rosetón para él, ventanales para lo demás) y mejorar el material (opción A). Reemplaza el R4 original.  
**Origen:** El 2026-12-13 Francisco aprobó generar vitrales propios para MARCOR y para los casos que repiten arte: «hay que ver qué sentido darle a los vitrales para generar cosas bien». Esta especificación define ese sentido. La generación espera a que lo apruebe.  
**Relación:** extiende SPEC-002 (familia pictórica) y SPEC-004 (MARCOR usa Encuentro provisionalmente).

## Problema

Hoy hay 7 vitrales para 15 lugares. Seis casos comparten arte con otro (Ámbar, Carmesí, Camino y Rutas se repiten). Además se mezclan dos ideas sin regla:

- Escenas con la figura ilustrada de Francisco (Jade, Carmesí, Índigo, Ámbar), usadas tanto en páginas sobre él como en casos.
- Escenas de lugares sin figura y con otro acabado, más brillante (Camino, Encuentro, Rutas).

Quien recorre el sitio no puede deducir por qué un caso lleva uno u otro.

## Resultado para el usuario

Cada vitral dice algo, y el sistema se entiende sin explicarlo:

- La figura aparece donde la página habla de Francisco.
- Cada caso tiene un vitral propio que traduce su problema a un lugar.
- La luz distingue el trabajo profesional del trabajo propio.

## Requisitos

- **R1. La figura es Francisco.** Solo las páginas sobre él muestran la figura ilustrada:
  - Inicio: Jade, exploración.
  - Proyectos: Carmesí, construcción.
  - Perfil: Índigo, contemplación.
  - 404: Índigo.

  Ningún caso lleva la figura.
- **R2. El caso es su problema hecho lugar.** Cada caso tiene un vitral propio, no repetido:
  - una escena sin personas, pantallas, texto ni logos;
  - un motivo central derivado de la pregunta del caso;
  - legible como silueta en la miniatura de 72 px.
- **R3. La luz distingue el contexto, no el estado.**
  - Laboral: luz de día; piedra, ocres y terracota.
  - Personal y colaborativo: noche; cobalto, teal y marfil.

  El estado (en curso, archivado…) solo lo comunica el texto.
- **R4. Material de vitral real.** Todos los vitrales, nuevos y rehechos, comparten:
  - líneas de plomo oscuras y gruesas que separan piezas grandes;
  - vidrio translúcido que transmite luz y brilla contra el fondo azul medianoche;
  - detalle pintado (grisalla) solo en caras, manos y objetos pequeños;
  - una paleta dominante por imagen, siguiendo R3;
  - la figura de Francisco con los rasgos ya elegidos (rizos, lentes, constelación de Piscis).

  Desaparece el anillo genérico de seis medallones. Camino, Encuentro y Rutas se rehacen en este material sin cambiar su escena.
- **R4b. La forma dice qué es la página.**
  - **Rosetón:** solo Inicio. Es la identidad de Francisco y se compone de forma radial, con tracería de piedra: un óculo central con la figura y lóbulos alrededor con motivos de su recorrido. No es una figura sobre una plataforma circular, para no acercarse a composiciones de franquicias.
  - **Ventanal:** las demás páginas y todos los casos. Es una ventana alta con arco y uno o más paños verticales (lancetas) bajo una tracería común.
  - **Paños:** el número de paños puede contar la estructura del caso cuando la tiene; por ejemplo, MARCOR tiene 4, uno por rol del flujo de bodega.
  - **Pendiente de plan:** el recorte, la miniatura y la versión móvil de cada forma. Hoy el código recorta en círculo.
- **R4c. Serie laboral («la nave»).** Pedido de Francisco el 2026-12-13: si MARCOR es ventanal, las demás empresas también, de forma coherente.
  - **Lo común:** todos los ventanales laborales comparten proporción (2:3), arco apuntado, marco de piedra, trébol con sol en la tracería, luz de día y material.
  - **Acento por empresa, tomado de su marca** (pedido de Francisco, 2026-12-13). Colores obtenidos de material público: logo de LinkedIn de MARCOR, logo y CSS de cydtec.com, y logo de LinkedIn y CSS de West Ingeniería.
    - MARCOR: dorado #B09753 sobre negro.
    - CyD: azul #1E3883 y gris #78787B.
    - West: cian #00A1DC con blanco, según su logo de LinkedIn (la web usa #1FA8DF, el mismo tono); es el acento de su único caso.

    Solo se usa el color, nunca logos, tipografías ni formas de marca (R5). Si un color choca con la luz de día o con el papiro, se usa una versión apagada del mismo tono.
  - **Paños:** su número solo cuenta una estructura que el caso ya afirma:
    - MARCOR, 4 (roles del flujo de bodega);
    - Modernización documental, 2 (flujo principal y trabajo pesado aparte);
    - West Ingeniería, 3 (MRP adoptado, simulación no entregada, prototipo de rutas por revisar).
  - **Trayectoria:** su ventanal tiene 3 paños, uno por empresa en orden cronológico (West, CyD, MARCOR), unidos por un camino ascendente. Reemplaza a Camino.
- **R4e. Serie personal («la nave de noche»).** Aprobada para generación el 2026-12-13.
  - **Lo común:** el mismo ventanal que la serie laboral, pero de noche: en el trébol, una luna con pocas estrellas en lugar del sol. Cielo cobalto e índigo, luz cálida de lámparas y el mismo acabado.
  - **Acento:** cada proyecto tiene uno propio; no hay marcas.
  - **Paños:** solo cuentan una estructura que el caso afirma:
    - Lumoria, 2: la biblioteca que existe y los formatos de estudio en desarrollo.
    - Flix Finder, 2: comparar viajes y observar el precio en el tiempo.
    - Nava YT, 1.
    - Balanceo, 3: lo individual, lo de pareja y lo familiar.
    - FichaNet, 2: los dos públicos, consultantes y profesionales.
    - crocheSer, 3: creación, conservación y compartición.
    - Mercadito, 1: proyecto de aprendizaje.
- **R4f. Páginas.**
  - **Inicio:** rosetón Jade v3.
  - **Proyectos:** ventanal de un paño con la figura construyendo (paleta carmesí).
  - **Perfil y 404:** ventanal de un paño con la figura sentada mirando la constelación (paleta índigo).
  - **Contacto:** ventanal de 2 paños, una puerta iluminada en cada uno y el puente que cruza el parteluz.
- **R4d. Un caso por empresa.** Pedido de Francisco el 2026-12-13 («¿por qué West separado?»).
  - **Qué cambia:** «Planificación en West» y el prototipo de rutas se unen en el caso `west` (`/trayectoria/west`), igual que MARCOR reúne varios sistemas.
  - **Qué se conserva:** cada trabajo mantiene su resultado en su propia sección (adoptado, no entregado, por revisar); ningún resultado se traslada a otro.
  - **Relación con SPEC-002:** reemplaza su decisión de contarlos como casos separados.
  - **Consecuencias:** Proyectos pasa a 10 casos, 3 de ellos laborales. Desaparecen las rutas `/trayectoria/planificacion-west` y la del prototipo de rutas, que no estaban publicadas con este contenido.
- **R5. Son metáforas, no evidencia.** Un vitral nunca muestra:
  - pantallas, datos, lugares reales, marcas ni clientes;
  - algo que el caso no afirme.

  Siguen siendo decorativos (`alt=""`): el texto de cada página transmite el contenido (AGENTS.md).
- **R6. Trazabilidad.** Cada vitral registra su prompt, su motivo y el caso al que pertenece, en `figcraft/exploracion/`.

## Motivo por caso (propuesta)

| Caso | Luz | Pregunta | Escena |
| --- | --- | --- | --- |
| MARCOR | día | Sistemas internos a la medida | Un camino de piedra une cuatro estaciones: mesa de planos bajo un arco, mesa de cotización con balanza, almacén con cajas apiladas, obra con andamios. Un solo cajón luminoso recorre el camino. |
| Modernización documental | día | Cambiar el backend sin perder de vista la operación | Dos paños: el acueducto sigue llevando agua mientras se reemplaza un arco con andamio; un canal aparte mueve un molino (trabajo pesado fuera del flujo principal). |
| West Ingeniería | día | Tres trabajos, cada uno con su propio resultado | Tres paños: un taller funcionando, la misma estructura sin terminar y un depósito con pedidos agrupados. Sin rutas ni optimización. |
| Lumoria | noche | Tener información no era suficiente | Biblioteca con un libro abierto y luminoso; láminas de vidrio ordenan formas abstractas sobre él. Existe el estudio `vitral-lumoria-v1`. |
| Flix Finder | noche | Encontrar una buena combinación para vernos | Se mantiene Rutas, que ya es su escena (dos caminos que se encuentran). Solo se rehace el acabado. |
| Nava YT | noche | Escuchar música sin depender de Chromium | Una caja de música pequeña junto a una ventana abierta; la música sale como cintas de vidrio. Liviana, sin maquinaria. |
| Balanceo | noche | Lo compartido también necesita espacio para lo personal | Una casa en corte: una mesa común con lámpara al centro y dos cuartos, cada uno con su propia luz. |
| FichaNet | noche | Entender una herramienta con quienes la iban a usar | Una mesa redonda vista desde arriba, con sillas alrededor de un plano abierto. |
| CrocheSer | noche | De una creación cercana a una idea de producto | Un ovillo y un ganchillo; el hilo dibuja en líneas un pequeño puesto de mercado aún sin construir. |
| Mercadito | noche | Aprender React construyendo una tienda | Un puesto de mercado armado con bloques de madera modulares; algunos bloques siguen en el suelo. |

Páginas:

- Trayectoria: ventanal de 3 paños (R4c), en lugar de Camino.
- Contacto conserva Encuentro (puente entre dos puertas).
- Ámbar queda libre, como alternativa para Perfil.

## Escenarios de aceptación

1. En `/proyectos`, al pasar por cada entrada, la vista previa muestra un vitral distinto para cada caso.
2. Ningún caso muestra la figura de Francisco; Inicio, Proyectos y Perfil sí.
3. Los cuatro casos laborales comparten luz de día y los personales, luz de noche, con el mismo material de plomo y vidrio.
3b. Solo Inicio muestra un rosetón; las demás páginas y los casos muestran ventanales.
4. Cada miniatura de 72 px se distingue por su silueta.
5. Cada vitral tiene su prompt y su motivo registrados.

## Restricciones

- Sin recursos ni composiciones de franquicias (AGENTS.md, DESIGN.md).
- Las imágenes se optimizan con `astro:assets`. Los originales PNG quedan en `figcraft/exploracion/`; en `app/assets/vitrales/` solo van las copias de entrega.
- La generación se hace con la herramienta de imagen usada en las exploraciones anteriores (image_gen, en Codex). En esta sesión, ArtCraft no genera imágenes.

## Dudas abiertas

- Piloto de forma y material (en curso): Jade rehecho como rosetón y MARCOR como ventanal de 4 paños. Su resultado decide si se sigue con el resto.
- Proporción del ventanal y cómo se ve en móvil y en la miniatura (se resuelve en el plan, con el piloto a la vista).
- Si el número de paños cuenta la estructura en todos los casos o solo donde es evidente.

## Registro

- 2026-12-13, piloto 2: `vitral-roseton-jade-v2` (la forma funciona; la figura quedó genérica y el lóbulo inferior parece un corazón) y `vitral-ventanal-marcor-v2` (4 paños claros; el tercio inferior quedó vacío y el vidrio, más plano). Francisco pidió coherencia entre empresas: se genera la serie laboral completa (R4c).
- 2026-12-13, piloto 1: `vitral-caso-marcor-v1` y `vitral-caso-balanceo-v1`, ambos en círculo. Las escenas se entienden, pero copiaron el anillo rojo de Carmesí y se ven como ilustración opaca más que como vidrio. Se conservan como estudio; motivaron la revisión de forma y material.
