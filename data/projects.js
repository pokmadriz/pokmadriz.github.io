/*
 * Datos del portfolio — Álvaro Martín · POK
 * Para añadir un proyecto nuevo: copia un bloque, cambia los textos y apunta
 * "cover" y "gallery" a imágenes optimizadas dentro de assets/.
 * Para añadir una pieza suelta: añade una entrada en "archive".
 * Deja "year" vacío ("") si no quieres mostrar año.
 */
window.PORTFOLIO = {
  selected: [
    {
      id: "outtlaw",
      index: "01",
      title: "OUTTLAW®",
      subtitle: "Marca propia: de la identidad al sistema completo",
      role: "Fundador y director creativo",
      year: "",
      focus: "Dirección creativa · Identidad · Producto · Web · Campañas",
      cover: "assets/outtlaw-chavales.jpg",
      coverAlt: "Imagen de campaña de OUTTLAW® en blanco y negro",
      coverPosition: "center 78%",
      context: "OUTTLAW® es una marca propia construida desde cero: identidad, producto físico, tienda online, email y campañas. Sirve como laboratorio real donde cada decisión visual se prueba contra ventas y respuesta de audiencia.",
      direction: "Un universo oscuro y editorial, en blanco y negro con acentos puntuales, que da coherencia a producto, fotografía, web y comunicación. La dirección creativa abarca desde el concepto de cada pieza hasta cómo se presenta en tienda y en campaña.",
      deliverables: ["Identidad y dirección de arte", "Diseño de producto físico", "Tienda online y fichas de producto", "Campañas y contenido", "Email marketing"],
      gallery: [
        { src: "assets/outtlaw-chavales.jpg", alt: "Campaña OUTTLAW®" },
        { src: "assets/outtlaw-torres.jpg", alt: "Imagen nocturna de campaña OUTTLAW®" },
        { src: "assets/outtlaw-coche.jpg", alt: "Campaña OUTTLAW® con coche" },
        { src: "assets/outtlaw-maffia-ficha.jpg", alt: "Ficha de producto de camiseta OUTTLAW®" },
        { src: "assets/outtlaw-sett-frente.jpg", alt: "Pasamontañas SETT 001 de OUTTLAW®" },
        { src: "assets/outtlaw-kintsugi.jpg", alt: "Pieza enmarcada Kintsugi de OUTTLAW®" }
      ]
    },
    {
      id: "second-chance",
      index: "02",
      title: "Second Chance (IA)",
      subtitle: "Dirección de arte y producción visual con IA para una serie",
      role: "Dirección de arte y producción visual con IA",
      year: "",
      focus: "Dirección de arte · Personajes · Escenas · Presentación · Animática",
      cover: "assets/sc-poster.jpg",
      coverAlt: "Imagen principal de Second Chance: tres personajes bajo la lluvia en una calle nocturna",
      context: "Second Chance es una serie de ficción ambientada en Madrid y en UDIT. El proyecto desarrolla su universo visual con IA: personajes, localizaciones, escenas clave, presentación de pitch y una animática de un minuto.",
      direction: "Una estética cinematográfica y nocturna, con lluvia, contrastes altos y un acento magenta en el título. El trabajo consistió en mantener la continuidad de personajes y tono entre escenas, fichas de personaje y piezas de presentación.",
      deliverables: ["Dirección de arte", "Diseño de personajes y fichas", "Escenas y localizaciones con IA", "Presentación de pitch", "Animática"],
      gallery: [
        { src: "assets/sc-poster.jpg", alt: "Imagen principal de Second Chance" },
        { src: "assets/sc-arresto.jpg", alt: "Escena de arresto de Second Chance" },
        { src: "assets/sc-triptico.jpg", alt: "Los tres protagonistas caminando" },
        { src: "assets/sc-maria-juicio.jpg", alt: "Escena de juicio" },
        { src: "assets/sc-pasillo.jpg", alt: "Pasillo de la universidad" },
        { src: "assets/sc-marcos-ficha.jpg", alt: "Ficha de personaje: Marcos" },
        { src: "assets/sc-juan-ficha.jpg", alt: "Ficha de personaje: Juan" },
        { src: "assets/sc-maria-ficha.jpg", alt: "Ficha de personaje: María" }
      ]
    },
    {
      id: "synora",
      index: "03",
      title: "Synora",
      subtitle: "Identidad visual y campañas con IA",
      role: "Dirección creativa e identidad visual",
      year: "",
      focus: "Dirección creativa · Identidad visual · Campañas con IA",
      cover: "assets/synora-luxury-campaign.jpg",
      coverAlt: "Campaña de moda de Synora con modelo y bolso",
      context: "Synora es un proyecto de dirección creativa y producción visual con IA. El trabajo incluye la identidad visual y un sistema de campañas de moda, belleza y producto pensado para marcas.",
      direction: "Imagen de moda editorial con luz cuidada, composiciones limpias y acabado de campaña. La IA se usa como herramienta de producción bajo una dirección de arte constante, para que todas las piezas pertenezcan al mismo universo.",
      deliverables: ["Identidad visual", "Dirección de arte de campañas", "Producción de imagen con IA", "Contenido para redes"],
      gallery: [
        { src: "assets/synora-luxury-campaign.jpg", alt: "Campaña de moda con bolso" },
        { src: "assets/synora-fragrance.jpg", alt: "Campaña surrealista de perfume" },
        { src: "assets/synora-moda-editorial.jpg", alt: "Editorial de moda en color" },
        { src: "assets/synora-celia-camera.jpg", alt: "Retrato de moda en estudio" },
        { src: "assets/synora-anillo.jpg", alt: "Campaña de joyería con anillo" }
      ]
    },
    {
      id: "denom-tejas",
      index: "04",
      title: "DENOM · Tejas HH",
      subtitle: "Dirección visual y producto para artistas",
      role: "Dirección visual y diseño de producto",
      year: "",
      focus: "Dirección visual · Diseño de producto · Contenido",
      cover: "assets/denom-2.jpg",
      coverAlt: "Espalda del plumífero DENOM de OUTTLAW®",
      context: "Colaboraciones de OUTTLAW® con artistas: el plumífero DENOM y piezas vinculadas a Tejas HH. Cada artista necesita que el producto y su presentación visual hablen su mismo lenguaje.",
      direction: "Producto negro con detalles gráficos propios de cada artista, fotografiado sobre fondo oscuro y presentado en carruseles limpios que muestran frente, espalda y detalles de construcción.",
      deliverables: ["Diseño de producto", "Dirección visual", "Fotografía y detalle de producto", "Carruseles de lanzamiento"],
      gallery: [
        { src: "assets/denom-1.jpg", alt: "Frente del plumífero DENOM" },
        { src: "assets/denom-2.jpg", alt: "Espalda del plumífero DENOM" },
        { src: "assets/denom-3.jpg", alt: "Detalle interior del plumífero DENOM" },
        { src: "assets/denom-4.jpg", alt: "Monograma DENOM" },
        { src: "assets/denom-cremallera.jpg", alt: "Detalle de cremallera" },
        { src: "assets/tejas-skimask.jpg", alt: "Pasamontañas Tejas HH" }
      ]
    }
  ],

  archive: [
    { src: "assets/lab-render.jpg", alt: "Render 3D de un estudio", label: "Render 3D · Estudio" },
    { src: "assets/lab-render-clay.jpg", alt: "Boceto 3D en clay del mismo estudio", label: "Boceto 3D · Clay" },
    { src: "assets/lab-consola.jpg", alt: "Sesión de estudio con consola", label: "Creative Studio · Sesión" },
    { src: "assets/lab-cristales.jpg", alt: "Detalle de cristales y mano", label: "Detalle · Cristales" },
    { src: "assets/lab-maffia-glitter.jpg", alt: "Detalle de prenda con glitter", label: "Detalle · Textil" },
    { src: "assets/lab-sett-detalle.jpg", alt: "Detalle de bordado", label: "Detalle · Bordado" },
    { src: "assets/lab-corazon-oro.jpg", alt: "Detalle de pieza con trazos dorados", label: "Detalle · Kintsugi" }
  ]
};
