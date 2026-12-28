/*
 * Datos del portfolio — Álvaro Martín · POK
 * Añadir un proyecto: copia un bloque de "selected" y apunta cover/gallery a assets/.
 * Añadir una pieza de archivo: añade una entrada en "archive".
 * "size" en archive: "tall" | "wide" | "normal" (controla la retícula).
 */
window.PORTFOLIO = {
  selected: [
    {
      id: "synora",
      index: "01",
      title: "Synora",
      subtitle: "Identidad visual y sistemas de campañas con IA",
      role: "Dirección creativa e identidad visual",
      focus: ["Identidad visual", "Dirección de arte", "Campañas con IA"],
      cover: "assets/synora-luxury-campaign.jpg",
      coverAlt: "Campaña de moda de Synora con modelo y bolso",
      context: "Synora es un proyecto de dirección creativa y producción visual con IA. El trabajo incluye la identidad visual y un sistema de campañas de moda, belleza y producto pensado para marcas.",
      direction: "Imagen de moda editorial con luz cuidada, composiciones limpias y acabado de campaña. La IA se usa como herramienta de producción bajo una dirección de arte constante, para que todas las piezas pertenezcan al mismo universo.",
      deliverables: ["Identidad visual", "Dirección de arte de campañas", "Producción de imagen con IA", "Contenido para redes"],
      gallery: [
        { src: "assets/synora-luxury-campaign.jpg", alt: "Campaña de moda con bolso" },
        { src: "assets/synora-fragrance.jpg", alt: "Campaña de perfume" },
        { src: "assets/synora-moda-editorial.jpg", alt: "Editorial de moda en color" },
        { src: "assets/synora-celia-camera.jpg", alt: "Retrato de moda en estudio" },
        { src: "assets/synora-anillo.jpg", alt: "Campaña de joyería con anillo" }
      ]
    },
    {
      id: "second-chance",
      index: "02",
      title: "Second Chance (IA)",
      subtitle: "Dirección de arte y producción visual cinematográfica con IA",
      role: "Dirección de arte y producción visual con IA",
      focus: ["Dirección de arte", "Personajes", "Cine", "Animática"],
      cover: "assets/sc-poster.jpg",
      coverAlt: "Imagen principal de Second Chance: tres personajes bajo la lluvia en una calle nocturna",
      context: "Second Chance es una serie de ficción ambientada en Madrid y en UDIT. El proyecto desarrolla su universo visual con IA: personajes, localizaciones, escenas, presentación y una animática de un minuto.",
      direction: "Una estética cinematográfica y nocturna, con lluvia, contrastes altos y un acento magenta en el título. El trabajo consistió en mantener la continuidad de personajes, luz y tono entre escenas, fichas de personaje y piezas de presentación.",
      deliverables: ["Dirección de arte", "Diseño de personajes y fichas", "Escenas y localizaciones con IA", "Presentación", "Animática"],
      gallery: [
        { src: "assets/sc-poster.jpg", alt: "Imagen principal de Second Chance" },
        { src: "assets/sc-triptico.jpg", alt: "Los tres protagonistas caminando" },
        { src: "assets/sc-pasillo.jpg", alt: "Pasillo de la universidad" },
        { src: "assets/sc-marcos-ficha.jpg", alt: "Ficha de personaje: Marcos" },
        { src: "assets/sc-juan-ficha.jpg", alt: "Ficha de personaje: Juan" },
        { src: "assets/sc-maria-ficha.jpg", alt: "Ficha de personaje: María" }
      ]
    },
    {
      id: "outtlaw",
      index: "03",
      title: "OUTTLAW®",
      subtitle: "Marca propia: dirección creativa, producto y ecommerce",
      role: "Fundador y director creativo",
      focus: ["Dirección de marca", "Diseño de producto", "Ecommerce"],
      cover: "assets/outtlaw-kintsugi.jpg",
      coverAlt: "Pieza Kintsugi enmarcada de OUTTLAW® sobre fondo negro",
      context: "OUTTLAW® es una marca propia construida desde cero: identidad, diseño de producto, tienda online, email y campañas. Funciona como un laboratorio real donde cada decisión de marca se prueba con producto y clientes reales.",
      direction: "Una dirección de marca sobria y editorial, sobre fondos oscuros, que da coherencia al producto, la fotografía, la tienda online y la comunicación. El trabajo abarca desde el concepto de cada pieza hasta cómo se presenta en ecommerce.",
      deliverables: ["Dirección de marca e identidad", "Diseño de producto", "Tienda online y fichas de producto", "Fotografía y detalle de producto", "Email marketing"],
      gallery: [
        { src: "assets/outtlaw-kintsugi.jpg", alt: "Pieza Kintsugi enmarcada" },
        { src: "assets/outtlaw-maffia-ficha.jpg", alt: "Ficha de producto de camiseta" },
        { src: "assets/lab-corazon-oro.jpg", alt: "Detalle de pieza con trazos dorados" },
        { src: "assets/lab-cristales.jpg", alt: "Detalle de cristales" },
        { src: "assets/outtlaw-torres.jpg", alt: "Imagen nocturna de campaña" },
        { src: "assets/lab-maffia-glitter.jpg", alt: "Detalle de textil con glitter" }
      ]
    }
  ],

  archive: [
    { src: "assets/lab-render.jpg", alt: "Render 3D de un estudio", label: "Render 3D · Estudio", size: "wide" },
    { src: "assets/lab-corazon-oro.jpg", alt: "Detalle de pieza con trazos dorados", label: "Detalle · Kintsugi", size: "tall" },
    { src: "assets/lab-consola.jpg", alt: "Sesión de estudio con consola", label: "Estudio · Proceso", size: "tall" },
    { src: "assets/lab-render-clay.jpg", alt: "Boceto 3D en clay del mismo estudio", label: "Boceto 3D · Clay", size: "wide" },
    { src: "assets/lab-cristales.jpg", alt: "Detalle de cristales", label: "Detalle · Cristales", size: "tall" },
    { src: "assets/lab-maffia-glitter.jpg", alt: "Detalle de textil con glitter", label: "Detalle · Textil", size: "tall" }
  ]
};
