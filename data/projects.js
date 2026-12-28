/*
 * Datos del portfolio — Álvaro Martín · POK
 * Añadir un proyecto: copia un bloque de "selected" y apunta cover/gallery a assets/.
 * gallery[].span controla la retícula editorial del caso: "hero" (ancho completo),
 *   "wide" (2/3), "half" (1/2), "third" (1/3, vertical).
 * Añadir una pieza a "Trabajos varios": añade una entrada en "archive".
 *   type: "video" para clips (src = mp4, poster = imagen).
 */
window.PORTFOLIO = {
  selected: [
    {
      id: "synora",
      index: "01",
      title: "Synora",
      subtitle: "Identidad de marca, logo y dirección de arte de campañas",
      role: "Dirección creativa e identidad de marca",
      focus: ["Logo e identidad", "Dirección de arte", "Campañas", "Anuncio"],
      cover: "assets/synora-cover-logo.jpg",
      coverAlt: "Logotipo cromado de Synora junto al nombre de la marca sobre fondo negro",
      context: "Synora es una marca construida desde su identidad: diseño del logotipo, sistema visual y manual de marca. Sobre esa base se desarrolló la dirección de arte de campañas de moda, belleza y producto, y un anuncio de presentación.",
      direction: "Un símbolo cromado con destello, tipografía serif elegante y una paleta oscura con acentos metálicos. La misma dirección de arte se mantiene en campañas, piezas para redes y anuncio, para que todo pertenezca al mismo universo.",
      deliverables: ["Diseño de logotipo", "Manual de identidad de marca", "Dirección de arte de campañas", "Anuncio de presentación", "Contenido para redes"],
      video: {
        src: "assets/video/synora-anuncio.mp4",
        poster: "assets/video/synora-anuncio-poster.jpg",
        label: "Anuncio de presentación de Synora"
      },
      gallery: [
        { src: "assets/synora-manual-logo.jpg", alt: "Manual de identidad: construcción del logotipo", span: "hero" },
        { src: "assets/synora-manual-chrome.jpg", alt: "Manual de identidad: versión cromada del símbolo", span: "half" },
        { src: "assets/synora-manual-tipografia.jpg", alt: "Manual de identidad: tipografía", span: "half" },
        { src: "assets/synora-luxury-campaign.jpg", alt: "Campaña de moda con bolso", span: "third" },
        { src: "assets/synora-fragrance.jpg", alt: "Campaña de perfume", span: "third" },
        { src: "assets/synora-anillo.jpg", alt: "Campaña de joyería con anillo", span: "third" },
        { src: "assets/synora-moda-editorial.jpg", alt: "Editorial de moda en color", span: "wide" },
        { src: "assets/synora-celia-camera.jpg", alt: "Retrato de moda en estudio", span: "third" },
        { src: "assets/synora-manual-paleta.jpg", alt: "Manual de identidad: paleta de color", span: "half" },
        { src: "assets/synora-manual-aplicaciones.jpg", alt: "Manual de identidad: aplicaciones de marca", span: "half" }
      ]
    },
    {
      id: "second-chance",
      index: "02",
      title: "Second Chance",
      subtitle: "Dirección de arte y producción visual cinematográfica",
      role: "Dirección de arte y producción visual",
      focus: ["Dirección de arte", "Personajes", "Cine", "Animática"],
      cover: "assets/sc-poster.jpg",
      coverAlt: "Imagen principal de Second Chance: tres personajes bajo la lluvia en una calle nocturna",
      context: "Second Chance es una serie de ficción ambientada en Madrid y en UDIT. El proyecto desarrolla su universo visual: personajes, localizaciones, escenas, presentación y una animática de un minuto.",
      direction: "Una estética cinematográfica y nocturna, con lluvia, contrastes altos y un acento magenta en el título. El trabajo consistió en mantener la continuidad de personajes, luz y tono entre escenas, fichas de personaje y piezas de presentación.",
      deliverables: ["Dirección de arte", "Diseño de personajes y fichas", "Escenas y localizaciones", "Presentación", "Animática"],
      video: {
        src: "assets/video/second-chance-animatica.mp4",
        poster: "assets/video/second-chance-poster.jpg",
        label: "Animática de Second Chance"
      },
      gallery: [
        { src: "assets/sc-poster.jpg", alt: "Imagen principal de Second Chance", span: "hero" },
        { src: "assets/sc-marcos-ficha.jpg", alt: "Ficha de personaje: Marcos", span: "third" },
        { src: "assets/sc-juan-ficha.jpg", alt: "Ficha de personaje: Juan", span: "third" },
        { src: "assets/sc-maria-ficha.jpg", alt: "Ficha de personaje: María", span: "third" },
        { src: "assets/sc-triptico.jpg", alt: "Los tres protagonistas caminando", span: "half" },
        { src: "assets/sc-pasillo.jpg", alt: "Pasillo de la universidad", span: "half" }
      ]
    },
    {
      id: "outtlaw",
      index: "03",
      title: "OUTTLAW®",
      subtitle: "Marca propia: esencia, identidad y dirección creativa",
      role: "Fundador y director creativo",
      focus: ["Esencia de marca", "Identidad", "Dirección creativa", "Dirección de arte"],
      cover: "assets/outtlaw-cover-tt.jpg",
      coverAlt: "Monograma TT y logotipo OUTTLAW® sobre fondo negro",
      context: "OUTTLAW® es una marca propia construida desde cero. El trabajo parte de su esencia: el monograma TT, el logotipo y un universo visual oscuro y editorial que define cómo se presenta la marca en cada pieza.",
      direction: "Una dirección creativa sobria, sobre fondos negros, donde el monograma, la tipografía serif, la luz y el detalle construyen un universo reconocible. Cada pieza —producto, fotografía o campaña— responde a esa misma identidad.",
      deliverables: ["Esencia y dirección de marca", "Monograma TT y logotipo", "Dirección de arte y universo visual", "Fotografía y detalle", "Campañas"],
      gallery: [
        { src: "assets/outtlaw-cover-tt.jpg", alt: "Monograma TT y logotipo OUTTLAW®", span: "hero" },
        { src: "assets/outtlaw-kintsugi.jpg", alt: "Pieza Kintsugi enmarcada", span: "third" },
        { src: "assets/lab-corazon-oro.jpg", alt: "Detalle de pieza con trazos dorados", span: "third" },
        { src: "assets/outtlaw-torres.jpg", alt: "Imagen nocturna de campaña", span: "third" },
        { src: "assets/lab-cristales.jpg", alt: "Detalle de cristales", span: "half" },
        { src: "assets/lab-maffia-glitter.jpg", alt: "Detalle de textil con glitter", span: "half" }
      ]
    }
  ],

  archive: [
    { src: "assets/lab-render.jpg", alt: "Render 3D de un estudio", label: "Render 3D · Estudio", orient: "portrait" },
    { type: "video", src: "assets/video/synora-anuncio.mp4", poster: "assets/video/synora-anuncio-poster.jpg", alt: "Anuncio de presentación de Synora", label: "Synora · Anuncio", orient: "portrait" },
    { src: "assets/lab-corazon-oro.jpg", alt: "Detalle de pieza con trazos dorados", label: "Detalle · Kintsugi", orient: "portrait" },
    { src: "assets/synora-manual-logo.jpg", alt: "Manual de identidad de Synora: logotipo", label: "Synora · Identidad", orient: "landscape" },
    { src: "assets/lab-consola.jpg", alt: "Sesión de estudio con consola", label: "Estudio · Proceso", orient: "portrait" },
    { type: "video", src: "assets/video/second-chance-animatica.mp4", poster: "assets/video/second-chance-poster.jpg", alt: "Animática de Second Chance", label: "Second Chance · Animática", orient: "landscape" },
    { src: "assets/lab-render-clay.jpg", alt: "Boceto 3D en clay del mismo estudio", label: "Boceto 3D · Clay", orient: "portrait" },
    { src: "assets/lab-cristales.jpg", alt: "Detalle de cristales", label: "Detalle · Cristales", orient: "portrait" },
    { src: "assets/synora-moda-editorial.jpg", alt: "Editorial de moda en color", label: "Synora · Editorial", orient: "landscape" },
    { src: "assets/lab-maffia-glitter.jpg", alt: "Detalle de textil con glitter", label: "Detalle · Textil", orient: "portrait" },
    { src: "assets/sc-triptico.jpg", alt: "Los tres protagonistas de Second Chance caminando", label: "Second Chance · Escena", orient: "landscape" }
  ]
};
