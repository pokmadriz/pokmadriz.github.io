/*
 * Datos del portfolio — Álvaro Martín · POK
 * Añadir un proyecto: copia un bloque de "selected" y apunta cover/gallery a assets/.
 * gallery[].span controla la retícula editorial del caso: "hero" (ancho completo),
 *   "wide" (2/3), "half" (1/2), "third" (1/3, vertical).
 * links: enlaces externos que aparecen dentro del caso.
 * notice: aviso editorial (por ejemplo, material bajo confidencialidad).
 * Añadir una pieza a "Trabajos varios": añade una entrada en "archive".
 *   type: "video" para clips (src = mp4, poster = imagen).
 *   ratio: proporción real ancho/alto de la pieza (todas comparten la misma altura).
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
      coverAlt: "Logotipo de Synora centrado sobre fondo negro",
      coverStyle: "logo",
      hoverImage: "assets/synora-reloj-marmol.jpg",
      context: "Synora es una marca construida desde su identidad: diseño del logotipo, sistema visual y manual de marca. Sobre esa base se desarrolló la dirección de arte de campañas de moda, belleza y producto, y un anuncio de presentación.",
      direction: "Un símbolo cromado con destello, tipografía serif elegante y una paleta oscura con acentos metálicos. La misma dirección de arte se mantiene en campañas, retratos de modelo, piezas para redes y anuncio, para que todo pertenezca al mismo universo.",
      deliverables: ["Diseño de logotipo", "Manual de identidad de marca", "Dirección de arte de campañas", "Anuncio de presentación", "Contenido para redes"],
      video: {
        src: "assets/video/synora-anuncio.mp4",
        poster: "assets/video/synora-anuncio-poster.jpg",
        label: "Anuncio de presentación de Synora"
      },
      links: [
        { label: "Instagram", value: "@synoramodels", href: "https://www.instagram.com/synoramodels/" },
      ],
      gallery: [
        { src: "assets/synora-manual-logo.jpg", alt: "Manual de identidad: construcción del logotipo", span: "hero" },
        { src: "assets/synora-manual-chrome.jpg", alt: "Manual de identidad: versión cromada del símbolo", span: "half" },
        { src: "assets/synora-manual-paleta.jpg", alt: "Manual de identidad: paleta de color", span: "half" },
        { src: "assets/synora-reloj-marmol.jpg", alt: "Mano esculpida en mármol negro con reloj Synora", span: "third", fit: "contain", bg: "#050506" },
        { src: "assets/synora-perfume-ambar.jpg", alt: "Macro de frasco de perfume ámbar", span: "third", fit: "contain", bg: "#050506" },
        { src: "assets/synora-cromo-liquido.jpg", alt: "Escultura de cromo líquido sobre negro", span: "third", fit: "contain", bg: "#000000" },
        { src: "assets/synora-perfil.jpg", alt: "Retrato de perfil en clave baja", span: "third" },
        { src: "assets/synora-modelo-bn-mujer.jpg", alt: "Retrato femenino en blanco y negro", span: "third" },
        { src: "assets/synora-luxury-campaign.jpg", alt: "Campaña de moda con bolso", span: "third" },
        { src: "assets/synora-modelo-editorial.jpg", alt: "Fotografía editorial de modelo", span: "third" },
        { src: "assets/synora-fragrance.jpg", alt: "Campaña de perfume", span: "third" },
        { src: "assets/synora-anillo.jpg", alt: "Campaña de joyería con anillo", span: "third" },
        { src: "assets/synora-moda-editorial.jpg", alt: "Editorial de moda en color", span: "hero" },
      ]
    },
    {
      id: "telefonica",
      index: "02",
      title: "Telefónica · eSIMFLAG",
      subtitle: "Diseño gráfico y visual en prácticas",
      role: "Diseñador Gráfico y Visual (Prácticas)",
      focus: ["Campañas Google y Meta", "Adaptación multicanal", "Piezas editoriales", "Partners"],
      cover: "assets/esimflag-cover-logo.jpg",
      coverAlt: "Logotipo de eSim FLAG centrado sobre fondo negro",
      coverStyle: "logo",
      hoverImage: "assets/esimflag-forbes.jpg",
      context: "Diseñador Gráfico y Visual (Prácticas) · Proyecto eSIMFLAG (sept. 2026 – actualidad). Diseño de creatividades para campañas en Google y Meta, adaptación multicanal, piezas editoriales y materiales visuales para partners.",
      direction: "Trabajo de diseño aplicado a campañas y a distintos formatos y canales, manteniendo la coherencia visual de la marca en cada pieza.",
      deliverables: ["Creatividades para campañas en Google y Meta", "Adaptación multicanal", "Piezas editoriales", "Materiales visuales para partners"],
      notice: "Algunas piezas internas permanecen privadas por confidencialidad.",
      links: [
        { label: "Web", value: "esimflag.com", href: "https://www.esimflag.com" },
      ],
      gallery: [
        { src: "assets/esimflag-sim.jpg", alt: "Mockup de tarjeta SIM y eSIM de eSim FLAG", span: "hero" },
        { src: "assets/esimflag-bf-horizontal.jpg", alt: "Campaña Black Friday, formato horizontal", span: "hero", fit: "contain", bg: "#0b0b0d" },
        { src: "assets/esimflag-bf-vertical.jpg", alt: "Campaña Black Friday, formato vertical", span: "third", fit: "contain", bg: "#101014" },
        { src: "assets/esimflag-europa.jpg", alt: "Creatividad de campaña: viaja con datos ilimitados a Europa", span: "third" },
        { src: "assets/esimflag-forbes.jpg", alt: "Pieza editorial: viaja con la tranquilidad de estar siempre conectado", span: "third", fit: "contain", bg: "#0a3a3a" },
        { src: "assets/esimflag-troquel-frontal.jpg", alt: "Pieza troquelada, cara frontal: historias que no esperan al wifi", span: "third", fit: "contain", bg: "#eef2f6" },
        { src: "assets/esimflag-troquel-trasero.jpg", alt: "Pieza troquelada, cara trasera: cómo activar eSimFLAG", span: "third", fit: "contain", bg: "#f4f1ea" },
        { src: "assets/esimflag-cabify.jpg", alt: "Creatividad para partner Cabify", span: "third", fit: "contain", bg: "#d8d4cf" },
        { src: "assets/esimflag-mkoi.jpg", alt: "Overlay de campaña para emisión gaming", span: "hero" },
        { src: "assets/esimflag-iconos.jpg", alt: "Sistema de iconos 3D de eSim FLAG", span: "hero", fit: "contain", bg: "#f4f4f5" }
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
      coverAlt: "Monograma TT de OUTTLAW® centrado sobre fondo negro",
      coverStyle: "logo",
      hoverImage: "assets/outtlaw-campana-coche.jpg",
      context: "OUTTLAW® es una marca propia construida desde cero en Madrid. Su universo une identidad, fotografía editorial y campañas nocturnas con personas y artistas. También desarrolla colaboraciones con artistas, como DENOM: los DENOM PUFFERS, lanzados con el cantante en 2025, y el Corazón Kintsugi, creado para su disco Kintsugi.",
      direction: "Una dirección creativa oscura y editorial: blanco y negro, flash directo, grano y escenas nocturnas. El monograma TT, la tipografía y los querubines conectan las campañas con la identidad de la marca. En las colaboraciones con DENOM, ese lenguaje se adapta al artista y a su música, desde el azul de los DENOM PUFFERS hasta el oro del Corazón Kintsugi.",
      deliverables: ["Esencia y dirección de marca", "Monograma TT y logotipo", "Dirección de arte y fotografía editorial", "Vídeo de campaña", "Colaboraciones con artistas: DENOM"],
      links: [
        { label: "Web", value: "outtlawspain.com", href: "https://outtlawspain.com" },
        { label: "Instagram", value: "@outtlawspain", href: "https://www.instagram.com/outtlawspain/" }
      ],
      video: {
        src: "assets/video/outtlaw-sett001-campana.mp4",
        poster: "assets/video/outtlaw-sett001-campana-poster.jpg",
        label: "Vídeo de campaña OUTTLAW® · SETT 001",
        portrait: true
      },
      gallery: [
        { src: "assets/outtlaw-campana-coche.jpg", alt: "Campaña OUTTLAW®: tres chavales en el coche", span: "third" },
        { src: "assets/outtlaw-campana-salida-coche.jpg", alt: "Campaña OUTTLAW®: saliendo del coche de noche", span: "third" },
        { src: "assets/outtlaw-campana-retrato.jpg", alt: "Retrato de campaña con pasamontañas OUTTLAW® TT", span: "third" },
        { src: "assets/outtlaw-campana-mitad-cara.jpg", alt: "Retrato editorial: mitad cara, mitad pasamontañas", span: "third" },
        { src: "assets/outtlaw-campana-flash.jpg", alt: "Fotografía editorial con flash y movimiento", span: "third" },
        { src: "assets/outtlaw-campana-azotea.jpg", alt: "OUTTLAW® en una azotea de Madrid de noche", span: "third" },
        { src: "assets/outtlaw-campana-estudio.jpg", alt: "El universo de OUTTLAW®: productor en un estudio de música", span: "third" },
        { src: "assets/outtlaw-torres.jpg", alt: "Imagen nocturna de campaña en Madrid", span: "third" },
        { src: "assets/outtlaw-grafica-angeles.jpg", alt: "Logotipo OUTTLAW® acompañado de querubines", span: "third" },
        { src: "assets/outtlaw-denom-x-outtlaw.jpg", alt: "DENOM X OUTTLAW®: retrato del cantante para la colaboración", span: "wide" },
        { src: "assets/outtlaw-corazon-piedra.jpg", alt: "DENOM X OUTTLAW®: Corazón Kintsugi, pieza del disco Kintsugi", span: "third" },
        { src: "assets/outtlaw-denom-playa.jpg", alt: "DENOM X OUTTLAW®: imagen editorial de DENOM PUFFERS", span: "hero" },
      ]
    },
    {
      id: "madcine",
      index: "04",
      title: "MadCine Plus",
      subtitle: "Identidad visual, manual de marca y diseño de la app",
      role: "Dirección creativa e identidad visual",
      focus: ["Identidad", "Manual de marca", "App", "Aplicaciones"],
      cover: "assets/madcine-cover-logo.jpg",
      coverAlt: "Logotipo de MadCine+ centrado sobre fondo negro",
      coverStyle: "logo",
      hoverImage: "assets/madcine-aplicaciones.jpg",
      context: "MadCine+ es un concurso continuo de cortometrajes que culmina en una gala. El proyecto reúne la identidad visual de la marca, su manual y la guía de estilo de la app: logotipo, paleta, tipografía y aplicaciones.",
      direction: "Cine y moda, alfombra roja y evento privado. La marca se comporta como una invitación: negro, gris y un rojo protagonista, con el logotipo MadCine+ y una tipografía Manrope de contraste entre pesos.",
      deliverables: ["Diseño de logotipo", "Manual de identidad visual", "Guía de estilo de la app", "Aplicaciones para redes, app y cartel"],
      gallery: [
        { src: "assets/madcine-portada.jpg", alt: "Portada del manual de identidad visual de MadCine+", span: "hero" },
        { src: "assets/madcine-paleta.jpg", alt: "Manual de identidad: paleta de color", span: "half" },
        { src: "assets/madcine-tipografia.jpg", alt: "Manual de identidad: tipografía Manrope", span: "half" },
        { src: "assets/madcine-usos.jpg", alt: "Manual de identidad: usos del logotipo", span: "half" },
        { src: "assets/madcine-color.jpg", alt: "Manual de identidad: color por contexto", span: "half" },
        { src: "assets/madcine-aplicaciones.jpg", alt: "Aplicaciones en redes, story y cartel de la gala", span: "hero" },
        { src: "assets/madcine-app-invitacion.jpg", alt: "App: pantalla de invitación", span: "third" },
        { src: "assets/madcine-app-home.jpg", alt: "App: pantalla de inicio", span: "third" },
        { src: "assets/madcine-app-detalle.jpg", alt: "App: detalle de un cortometraje", span: "third" },
        { src: "assets/madcine-app-voto.jpg", alt: "App: confirmación de voto", span: "third" },
        { src: "assets/madcine-app-entradas.jpg", alt: "App: entradas para la gala", span: "third" }
      ]
    },
    {
      id: "second-chance",
      index: "05",
      title: "Second Chance",
      subtitle: "Dirección de arte y producción visual cinematográfica",
      role: "Dirección de arte y producción visual",
      focus: ["Dirección de arte", "Personajes", "Cine", "Animática"],
      cover: "assets/sc-poster.jpg",
      coverAlt: "Imagen principal de Second Chance: tres personajes bajo la lluvia en una calle nocturna",
      hoverImage: "assets/sc-escena-callejon.jpg",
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
        { src: "assets/sc-escena-noche.jpg", alt: "Escena nocturna en el interior de un coche", span: "half" },
        { src: "assets/sc-escena-pasillo-noche.jpg", alt: "Escena nocturna en un pasillo", span: "half" },
        { src: "assets/sc-marcos-ficha.jpg", alt: "Ficha de personaje: Marcos", span: "third" },
        { src: "assets/sc-juan-ficha.jpg", alt: "Ficha de personaje: Juan", span: "third" },
        { src: "assets/sc-maria-ficha.jpg", alt: "Ficha de personaje: María", span: "third" },
        { src: "assets/sc-escena-callejon.jpg", alt: "Escena en un callejón de noche", span: "half" },
        { src: "assets/sc-escena-capucha.jpg", alt: "Retrato cinematográfico bajo la lluvia", span: "half" },
        { src: "assets/sc-escena-noche-calle.jpg", alt: "Escena nocturna en la calle", span: "half" },
        { src: "assets/sc-escena-udit.jpg", alt: "Localización: fachada de la universidad", span: "half" },
        { src: "assets/sc-pasillo.jpg", alt: "Pasillo de la universidad", span: "half" },
        { src: "assets/sc-escena-pintura.jpg", alt: "Escena de un personaje pintando", span: "half" },
        { src: "assets/sc-triptico.jpg", alt: "Los tres protagonistas caminando", span: "hero" }
      ]
    },
    {
      id: "ikea-poang",
      index: "06",
      title: "IKEA · POÄNG",
      subtitle: "Propuesta de campaña · 50 aniversario POÄNG",
      role: "Dirección de arte, copywriting e instalación en punto de venta",
      focus: ["Concepto de campaña", "Dirección de arte", "Copywriting", "Punto de venta"],
      cover: "assets/ikea-poang-cover.jpg",
      coverAlt: "Propuesta de campaña IKEA · POÄNG: cartel y sillón POÄNG sobre una plataforma circular",
      context: "Propuesta de campaña · 50 aniversario POÄNG — Dirección de arte, copywriting e instalación en punto de venta. Con humor, la campaña compara lo efímero de algunas relaciones con la durabilidad de un clásico: «Te cambió en 2 meses» frente a «50 años y nunca te falló».",
      direction: "El cartel adopta el lenguaje de los manuales de IKEA, con una ilustración lineal, tipografía contundente y una etiqueta de producto. La idea se traslada al espacio físico mediante una instalación con un sillón POÄNG y fichas informativas, bajo el mensaje «Si eliges comodidad asegúrate que dure».",
      deliverables: ["Concepto de campaña", "Copywriting", "Cartel principal", "Etiquetas de producto", "Diseño de instalación en punto de venta"],
      gallery: [
        { src: "assets/ikea-poang.jpg", alt: "IKEA · POÄNG: cartel de campaña y propuesta de instalación en punto de venta", span: "hero", fit: "contain", bg: "#050506" }
      ]
    }
  ],

  archive: [
    { type: "video", src: "assets/video/boceto-render.mp4", poster: "assets/video/boceto-render-poster.jpg", alt: "Vídeo del boceto 3D en clay al render final", label: "Boceto 3D a render", orient: "portrait", ratio: "9 / 16" },
    { src: "assets/lab-render.jpg", alt: "Render 3D de un estudio", label: "Render 3D", orient: "landscape", ratio: "611 / 571" },
    { src: "assets/meditar-coleccion.jpg", alt: "Colección editorial Meditar: cubiertas troqueladas", label: "Colección editorial Meditar", orient: "landscape", ratio: "1600 / 892" },
    { type: "video", src: "assets/video/synora-anuncio.mp4", poster: "assets/video/synora-anuncio-poster.jpg", alt: "Anuncio de presentación de Synora", label: "Anuncio Synora", orient: "portrait", ratio: "9 / 16" },
    { src: "assets/lab-corazon-oro.jpg", alt: "Detalle de pieza con trazos dorados", label: "Detalle Kintsugi", orient: "portrait", ratio: "1600 / 2132" },
    { src: "assets/synora-modelo-cine.jpg", alt: "Retrato cinematográfico de modelo", label: "Retrato Synora", orient: "portrait", ratio: "1073 / 1600" },
    { src: "assets/outtlaw-querubin.jpg", alt: "Gráfica OUTTLAW con querubín", label: "Gráfica OUTTLAW", orient: "portrait", ratio: "1280 / 1600" },
    { src: "assets/synora-manual-logo.jpg", alt: "Manual de identidad de Synora: logotipo", label: "Identidad Synora", orient: "landscape", ratio: "16 / 9" },
    { src: "assets/meditar-spread.jpg", alt: "Maquetación interior de libro editorial Meditar", label: "Maquetación editorial Meditar", orient: "landscape", ratio: "1600 / 892" },
    { src: "assets/lab-consola.jpg", alt: "Sesión de estudio con consola", label: "Estudio", orient: "portrait", ratio: "1080 / 1350" },
    { type: "video", src: "assets/video/second-chance-animatica.mp4", poster: "assets/video/second-chance-poster.jpg", alt: "Animática de Second Chance", label: "Animática Second Chance", orient: "landscape", ratio: "16 / 9" },
    { src: "assets/madcine-aplicaciones.jpg", alt: "Aplicaciones de MadCine+ en redes, story y cartel", label: "MadCine+", orient: "landscape", ratio: "1600 / 1130" },
    { src: "assets/synora-moda-editorial.jpg", alt: "Editorial de moda en color", label: "Editorial Synora", orient: "landscape", ratio: "16 / 9" },
    { src: "assets/outtlaw-suite-detalle.jpg", alt: "Detalle del espacio OUTTLAW Business Suite", label: "Business Suite", orient: "landscape", ratio: "16 / 9" },
    { src: "assets/sc-escena-pintura.jpg", alt: "Escena de Second Chance: personaje pintando", label: "Escena Second Chance", orient: "landscape", ratio: "16 / 9" }
  ]
};
