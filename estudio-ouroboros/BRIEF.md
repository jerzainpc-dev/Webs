# Estudio Ouroboros — brief creativo del sitio

**Lema:** *Recuerdos que nunca terminan.*
**Qué vendemos:** edición profesional de foto y video recuerdo. Hay dos clientes:
1. **Familias:** postales de temporada (Navidad, 12 de diciembre, cumpleaños), videos recuerdo de 15–30 s, fotos en movimiento (parallax 2.5D) y restauración de fotos antiguas.
2. **Estudios fotográficos:** edición por volumen (retoque, color, fondos, videos de sesión) con entrega en 24–72 h y precios por lote.

**Idioma:** español de México, en tono cálido, seguro y sin tecnicismos.

## Concepto
El ouroboros es la serpiente emplumada que se muerde la cola: un ciclo que no termina. El emblema B tiene un **lente** en el centro, con el diafragma convertido en piedra del sol: *el lente que detiene el tiempo*.
La página entera es un ciclo, y lo que termina vuelve a empezar:
- El scroll arranca en el lente y **el diafragma se abre** para entrar a los trabajos.
- Al final, el footer vuelve a cerrar el lente con el mismo emblema; el ciclo se completa.
- Los videos de muestra son **loops perfectos**.

## Identidad visual
| Token | Valor | Uso |
|---|---|---|
| obsidiana | `#0A0806` | fondo principal |
| tierra | `#17110A` | secciones alternas |
| oro | `#C9A24A` | acentos, líneas, botones |
| oro claro | `#EBCB7A` | brillos, hover |
| jade | `#1F7A5A` | acento secundario, detalles |
| hueso | `#F2E8D5` | texto principal |
| humo | `#A89C88` | texto secundario |

- **Tipografía:**
  - Títulos: *Cormorant Garamond*, en italic para las frases emotivas.
  - Etiquetas en versalitas espaciadas: *Cinzel*, siempre pequeño.
  - Cuerpo: *Manrope*.
- **Texturas:** grano fino de película sobre todo (overlay SVG noise, opacidad 0.05). Grecas (step-fret) como divisores en línea dorada fina, nunca en bloques pesados.
- **Movimiento:** lento y ceremonial, con easing `cubic-bezier(.2,.7,.1,1)`. Nada rebota. Respetar `prefers-reduced-motion`.

## Secciones
1. **Hero, "El lente":**
   - El emblema B al centro, con el anillo de glifos girando muy lento (60 s por vuelta).
   - Título: "Estudio Ouroboros", y debajo: "Recuerdos que nunca terminan."
   - Al hacer scroll, una máscara circular crece desde el centro del lente y revela la primera foto del portafolio (clip-path circle).
   - **Ranura para el clip del lente** que mandará el usuario: `<video>` con `assets/video/intro-lente.mp4`. Si no existe, se usa la imagen estática.
2. **Manifiesto:** tres líneas grandes en Cormorant sobre lo que hacemos, con una palabra en oro: "Cada foto es un instante que *se queda*."
3. **Trabajos:** galería asimétrica tipo editorial con 6 piezas. Al pasar el mouse cada pieza "respira" con un ken burns lento, y la etiqueta en Cinzel dice el tipo: POSTAL, VIDEO RECUERDO, RESTAURACIÓN…
4. **Antes / Después:** slider comparativo arrastrable. El tirador es una cuenta de jade dentro de un aro de oro. Dos casos: foto antigua dañada → restaurada; foto casera → postal navideña.
5. **El ciclo, el proceso:** 4 pasos dispuestos sobre un círculo (el cuerpo de la serpiente), que se iluminan uno a uno al hacer scroll: *Nos envías tus fotos → Creamos → Revisas → Recibes y compartes*. La flecha final vuelve al inicio.
6. **Servicios y precios (MXN):**
   - Postal de temporada: desde $150
   - Video recuerdo 15–30 s: desde $300
   - Foto en movimiento 2.5D: desde $120
   - Restauración: desde $180
   - Combo Navidad (postal + video): $399
7. **Para estudios fotográficos:** bloque B2B en jade oscuro. "Tu estudio dispara, nosotros editamos." Ofrece lotes, entrega en 24–72 h, prueba gratis de 3 fotos y marca blanca. CTA: "Pide tu prueba gratis".
8. **Contacto:** botón grande de WhatsApp (placeholder `52XXXXXXXXXX`) y un formulario corto (nombre, qué necesitas, fecha). El cierre repite el emblema: el lente se cierra.

## Técnico
- Sitio estático: `index.html` + `css/` + `js/`, sin framework, sin build. GSAP + ScrollTrigger por CDN está permitido.
- Mobile-first. La mayoría del tráfico vendrá de WhatsApp/Facebook en celular.
- Imágenes en WebP/JPG optimizadas (≤ 300 KB cada una), con `loading="lazy"`.
- Accesible: contraste AA, `alt` descriptivos, foco visible.
- Todas las personas de las imágenes de muestra son **ficticias**, generadas con GPT Image. Nada de fotos reales de clientes ni de la familia.
