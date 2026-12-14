# Revisión de diseño: Estudio Ouroboros (impeccable + hallmark + taste-skill)

Objetivo: que el sitio se vea **premium y diferente**, sin los tics de las páginas hechas por IA.
Se conserva la identidad: obsidiana, oro y jade, el emblema B, la intro del lente, la serpiente y el ciclo.
Este es un *refinamiento*, no un rediseño: no cambiar textos de precios, servicios ni contacto.

## Lo que ya funciona (no tocar)
- Intro de video → el sitio emerge del lente; el lente que "se abre" al hacer scroll (máscara circular).
- El emblema con el sol girando; el comparador con la cuenta de jade; el ciclo en círculo.
- El texto: copy-lint de taste-skill da 0 FAIL / 0 WARN.

## Problemas encontrados (y cambio a aplicar)

### A. Tics de plantilla IA, marcados por las 3 herramientas
1. **Kicker en versalitas sobre cada título** ("GALERÍA DE RECUERDOS" sobre "Nuestros trabajos", etc., 6 veces). Es la marca n.º 1 de página generada.
   → Eliminar todos los `<p class="label">` que van encima de los h2. Los títulos se sostienen solos.
2. **Una palabra en cursiva dentro del título** (*se queda*, *nosotros editamos*, *guardar*).
   → Todos los títulos en romana y de un solo color. La frase del manifiesto queda en romana.
3. **Etiquetas en mayúsculas espaciadas con Cinzel** (figcaption, "DESCUBRE", "ANTES/DESPUÉS", botones de la intro).
   → Quitar Cinzel por completo. Las etiquetas van en Manrope, un paso más pequeñas, en minúscula/oración, sin tracking y nunca por debajo de 12px.
4. **Halos y brillos**: box-shadow de brillo dorado sin desplazamiento, halo radial detrás del lente y header de vidrio con blur.
   → Header sólido (obsidiana al 96 % + el grano ya existente, línea dorada de 1px abajo), sin backdrop-filter. Quitar el glow de los nodos del ciclo. El halo del lente se reduce a una sola luz cálida muy tenue o se elimina.
5. **Flecha pegada al texto** ("Saltar intro →", "↗", "↺", "↑").
   → Etiquetas con verbo y sin flechas: "Saltar intro", "Abrir WhatsApp", "Ver la intro otra vez", "Volver al inicio".
6. **Raya "—" en el `<title>`** → "Estudio Ouroboros | Recuerdos que nunca terminan".
7. **Zoom de imagen al pasar el mouse** (las fotos se escalan).
   → La imagen queda quieta. El contenedor responde: el filo dorado se enciende y el pie de foto sube 4px.

### B. Jerarquía y conversión (hallmark Floor 12, taste hero)
8. **La portada no tiene acción.** Se ven título y lema, pero no hay botón.
   → Debajo del lema, dos acciones: primaria "Cotiza tu recuerdo" (botón oro sólido, va a WhatsApp) y secundaria "Ver trabajos" (enlace con subrayado fino). Todo visible a 1280×800 sin scroll.

### C. Precios: de "5 tarjetas iguales" a algo propio
9. Cinco tarjetas idénticas con ornamentos en las esquinas es la plantilla de precios más común.
   → Convertirlas en una **carta / lista de precios grabada**, como el menú de un restaurante fino o una lápida tallada:
   - Una sola columna centrada, de 760px como máximo.
   - Cada servicio es una fila: nombre (Cormorant 30–34px) … línea punteada de relleno en oro tenue … precio (Cormorant, oro claro), con la descripción debajo en Manrope 15px color humo.
   - Separadores: una greca fina entre filas.
   - El **Combo Navidad** es la última fila, dentro de un marco de jade oscuro (#0F4A37 o más oscuro, para pasar AA con texto hueso) con la etiqueta en minúscula "el favorito de diciembre".
   - En el celular, el precio baja junto al nombre, sin la línea punteada.

### D. Contraste y tamaños (impeccable audit)
10. Texto hueso sobre jade #1F7A5A = 4.3:1. **Usar un jade oscuro para fondos con texto** (token `--jade-profundo`, por ejemplo #0E4A38) y dejar #1F7A5A solo para acentos y bordes. Esto aplica a `.combo`, `.send` y al bloque de estudios.
11. Ningún texto funcional por debajo de 12px ("Descubre", "Antes", "Después", figcaption).

### E. Sistema (hallmark Floor 1, 5, 14; taste)
12. **Cada color pasa por un token en `:root`.** Hoy hay literales sueltos (#073527, #0a0806b3, #000, #09271e…). Crear `--negro`, `--velo` (obsidiana translúcida), `--jade-profundo`, etc.
13. Los tracks de grid con imágenes usan `minmax(0,1fr)` (`.gallery`, `.comparison`, `.studio`, `.contact`).
14. Espaciado en escala de 4px (cambiar 7, 10, 14, 18 y 30px por 8, 12, 16, 20 y 32px).
15. Contenedor con tope y centrado (máx. 1240px); a 1920 crecen los márgenes, no las rejillas.
16. Estados `:active` en botones y enlaces (presión: translateY(1px)).
17. Primera línea del CSS: el sello de Hallmark y la línea de crítica (ver hallmark Floor 15).

### F. Ritmo de secciones (taste layout check)
18. Las secciones miden 0.67–1.25 pantallas, sin regla. Que cada sección principal ocupe **al menos una pantalla** en escritorio (`min-height: 100svh` menos el nav, contenido centrado verticalmente) o, si es corta, que se una con la siguiente. En particular:
    - "Para estudios" (0.67) se vuelve una pantalla completa partida: foto a sangre a la izquierda y texto a la derecha.
    - Contacto (0.72) ocupa una pantalla y cierra con el emblema.
19. Galería en celular: la tira horizontal deja ver la siguiente tarjeta, lo cual está bien, pero la primera queda corta del margen derecho. Ajustar el ancho de la tarjeta (82vw) y el scroll-padding para que el borde izquierdo coincida con el margen.
20. En celular, el lema "Recuerdos que nunca terminan." con sus flechas laterales desborda el margen. Ocultar las líneas laterales por debajo de 600px.

## Un momento "diferente" que suma (uno solo)
21. **El sello de cierre**: en el footer, el emblema plano gira 360° una sola vez cuando entra en pantalla (2.4 s, ease-out) y se detiene con la cabeza de la serpiente arriba. Rima con la intro: el ciclo se cierra.
    Respetar `prefers-reduced-motion`.
