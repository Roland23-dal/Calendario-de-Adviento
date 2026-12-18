/**
 * ============================================================================
 * CONFIGURACIÓN EDITABLE — NUESTRO DICIEMBRE
 * ============================================================================
 * Aquí puedes personalizar todos los textos, fechas, fotografías, música
 * y el contenido de los cuatro regalos sin tocar el resto del código.
 */
window.APP_CONFIG = {
  // 1. Portada (Sección inicial)
  hero: {
    eyebrow: 'Una pequeña historia de nosotros',
    title: 'Nuestro diciembre ',
    subtitle: 'Un pequeño viaje por nuestra historia, nuestros recuerdos y cinco sorpresas para ti.',
    photo: 'assets/images/Imagen_1.jpeg', // Reemplaza por ej. con 'assets/images/portada.jpg'
    caption: 'Siempre contigo '
  },

  // 2. Video corto de fondo (opcional, máx. 15s y luego cambia al fondo pastel)
  backgroundVideo: {
    enabled: true,
    src: 'assets/video/Video_background.mp4',
    maxDurationSeconds: 15
  },

  // 3. Música de fondo opcional (nunca se reproduce automáticamente)
  music: {
    src: 'assets/music/cancion.mp3'
  },

  // 3. Línea de tiempo: Nuestra historia (recuerdos de ejemplo reemplazables)
  memories: [
    {
      title: 'Cuando nos conocimos',
      photo: 'assets/images/Imagen_5.jpeg',
      caption: 'El inicio de todo',
      description: 'A pesar de que nos conocimos hace 4 años aun sigo aprediendo de ti mi amor, pasando momentos felices y complicados, aunque aun no lo creas, me haces mejor persona cada día'
    },
    {
      title: 'Nuestra primera fotografía',
      photo: 'assets/images/Imagen_2.jpeg',
      caption: 'Recuerdos bonitos',
      description: 'Recuerdos que quedan en fotos, nuestra primera fotito juntos, mira nuestras caritas de peques, quien iva a pensar que en ese momentos, contruiriamos una bonita historia de amor '
    },
    {
      title: 'Un momento que nunca olvidaré',
      photo: 'assets/images/Imagen_4.jpeg',
      caption: 'Inolvidable',
      description: 'Un momento inolvidable, nuestra primera fiestita juntos mi vida, un momento que jamas olvidare, aun me acuerdo como te veias nerviosita  '
    },
    {
      title: 'Uno de nuestros días favoritos',
      photo: 'assets/images/Imagen_3.jpeg',
      caption: 'Mi día favorito contigo',
      description: 'Este dia, este momento hermoso contigo miamor, nuestra mejor foto jajaja, te amo mi vida, y aun recuerdo mi tazita que aun la tengo, fue ese dia que la regalaste para mi cumpleaaños'
    },
    {
      title: 'Nuestro recuerdo más especial',
      photo: 'assets/images/Imagen_6.jpeg',
      caption: 'Tú y yo ',
      description: 'Tu cumpleaños, nuestro momento mas bonito, aunque no fue perfecto, fue especial paara ti y mas aún para mi, la pasamos lindo y sobre pese a todo juntos miniña. '
    }
  ],

  // 4. Transición hacia los regalos
  transition: {
    message: 'Nuestra historia está llena de pequeños momentos que guardo con mucho cariño. Pero todavía tengo cinco sorpresas preparadas para ti...',
    buttonText: 'Descubrir mis regalos'
  },

  // 5. Configuración del Calendario de Adviento
  advent: {
    // Opciones:
    // - 'daily' : Desbloquea cada regalo según su fecha/hora (`unlockAt`).
    // - 'all'   : Permite abrir todos los regalos desde el inicio.
    unlockMode: 'daily',

    subtitleDaily: 'Cada regalo se abrirá en su fecha especial.',
    subtitleAll: 'Toca cada cajita para descubrir tu sorpresa.'
  },

  // 6. Contenido de los cuatro regalos
  gifts: [
    {
      id: 1,
      type: 'letter',
      unlockAt: '2026-12-18T19:00:00',
      boxTitle: 'Regalo 1',
      boxHint: 'Nos ponemos modo cine',
      color: 'pink',
      modalTag: 'Regalo 1 · Carta de amor',
      modalTitle: 'Palabras que guardo para ti',
      letterParagraphs: [
        'Mi amor,',
        'Nos activamos modo cine total para ver la pelicula, cuanto nos encanta ver peliculas juntos mivida, por mas pelis juntos',
        'Gracias por cada risa, por tu paciencia, por tus abrazos y por hacer que los días normales se sientan especiales. TE AMO!!'
      ],
      letterSignature: 'Tu amorcito'
    },
    {
      id: 2,
      type: 'gallery',
      unlockAt: '2026-12-21T00:00:00',
      boxTitle: 'Regalo 2',
      boxHint: 'Nuestros recuerdos',
      color: 'wine',
      modalTag: 'Regalo 2 · Galería secreta',
      modalTitle: 'Pequeños instantes favoritos',
      gallery: [
        {
          photo: 'assets/images/Carta 2.jpeg',
          caption: 'Mi sonrisa favorita',
          note: 'Dicen que hay cosas capaces de endulzar un mal día, pero yo tengo la suerte de que la tuya lo consigue sin siquiera intentarlo. '
        },
        {
          photo: 'assets/images/Carta_2.jpeg',
          caption: 'Nosotros',
          note: 'Lo bonito de nosotros es que siempre encontramos la manera de hacer que la vida tenga un poquito más de dulzura. Y todavía quedan pequeñas sorpresas por descubrir. Abre tu regalo mi amor '
        }
      ]
    },
    {
      id: 3,
      type: 'physical',
      unlockAt: '2026-12-22T00:00:00',
      boxTitle: 'Regalo 3',
      boxHint: 'Tu imaginación tiene una sorpresa',
      color: 'pine',
      modalTag: 'Regalo 3',
      modalTitle: '¡Es hora de abrir tu regalo!',
      physicalTitle: 'Algo especial para tu lado creativo',
      physicalDescription: 'Porque me encanta ver todo lo bonito que haces y la ilusión que le pones a cada detalle. Simpre que lo veias me decias jaja ¡Corre a abrir tu regalo miamor!',
      physicalClue: 'Hecho para ti con mucho cariño '
    },
    {
      id: 4,
      type: 'physical',
      unlockAt: '2026-12-23T00:00:00',
      boxTitle: 'Regalo 4',
      boxHint: 'Para crear con tus manos',
      color: 'wine',
      modalTag: 'Regalo 4',
      modalTitle: '¡Tienes otro regalo esperando!',
      physicalTitle: 'Más inspiración para tus proyectos',
      physicalDescription: 'Porque me encanta ver todo lo bonito que haces y la ilusión que le pones a cada detalle. ¡Corre a abrir tu regalo Mi vida!',
      physicalClue: 'Disfrútalo muchísimo '
    },
    {
      id: 5,
      type: 'voucher',
      unlockAt: '2026-12-24T00:00:00',
      boxTitle: 'Regalo 5',
      boxHint: 'Un vale especial',
      color: 'pink',
      modalTag: 'Regalo 5 · Cupón romántico',
      modalTitle: 'Vale especial para ti',
      voucherBadge: 'Válido por tiempo ilimitado',
      voucherTitle: 'Una cita romántica a tu elección',
      voucherDescription: 'Incluye todo lo que tu desees y quieras mi amor.',
      voucherMeta: 'Canjeable cualquier día · Solo muéstrame esta pantalla '
    }
  ],

  // 7. Acertijo navideño (botón debajo del regalo 5 con PIN táctil y carta secreta)
  riddle: {
    buttonText: 'Acertijo navideño',
    pin: '23073015',
    hints: [
      'Fechas importantes de nosotros, ojo de ambos.',
      'La suma de dichas fechas será tu próximo número.',
      'La suma de todos tus regalos.'
    ],
    letterTag: 'Acertijo navideño · Carta secreta',
    letterTitle: '¡Adivinaste el código, mi amor!',
    letterParagraphs: [
      '¡Mi amor, acertaste el acertijo! - Sabía que lo lograrías, así como sé que puedes lograr todo aquello que te propones. Sé que en el camino a veces aparecen momentos difíciles, obstáculos y situaciones que ponen a prueba tu paciencia y tus fuerzas, pero también sé que eres capaz de superarlos y seguir adelante.Era todo un reto, ¿verdad,mi vida? JAJAJA. Pues lo superaste, y una vez más queda demostrado lo perseverante, capaz y constante que eres cuando realmente quieres conseguir algo. Admiro mucho esa parte de ti, esas ganas de seguir adelante incluso cuando las cosas no son fáciles. Nunca dudes de todo lo que puedes lograr ni de lo orgulloso que estoy de ti. Y aunque esta vez tú hayas ganado el reto, creo que el verdadero afortunado soy yo, porque entre tantas cosas bonitas que tiene la vida, tuve la suerte de encontrarme contigo y ganar el regalo más bonito: tenerte a mi lado. Te amo muchísimo. ',
    ],
    letterSignature: 'Con todo mi amor, Andreé'
  },

  // 8. Pantalla final (aparece al abrir los cinco regalos)
  finale: {
    heading: 'Gracias por ser parte de mi vida',
    photo: 'assets/images/final.svg',
    caption: 'Tú y yo ',
    message: 'Si llegaste hasta aquí, significa que hemos llegado al último día de esta pequeña aventura que preparé para ti. Quiero que sepas que cada recuerdo que hemos construido juntos ocupa un lugar muy especial en mi corazón. Estos cinco regalos son apenas pequeños detalles, porque ningún regalo podría compararse con lo feliz que me hace tenerte en mi vida.A pesar de todo lo que hemos pasado durante este año, de los momentos bonitos y también de aquellos que nos pusieron a prueba, aquí seguimos, mi amor. Terminamos este año juntos, de la mano y remando en la misma dirección, incluso cuando las cosas no siempre fueron fáciles. Y creo que eso es una de las cosas más bonitas de nosotros: que, a pesar de todo, seguimos eligiéndonos.Quiero que nunca olvides lo increíble que eres. Eres una mujer hermosa, inteligente, especial y, sobre todo, una persona con un corazón precioso. Admiro muchísimo la persona que eres y espero que nunca dejes de reconocer lo maravillosa que puedes llegar a ser.Sé que estos regalitos son pequeños, pero cada uno fue elegido pensando en ti, en tus gustos y en aquello que podría sacarte una sonrisa. Me hacía mucha ilusión imaginarte descubriendo cada sorpresa y espero que hayas disfrutado tanto abriéndolos como yo disfruté preparándolos.Y ahora que estamos a tan solo unas horas de Navidad, quiero dejarte algo más: esta noche no solo termina una pequeña aventura de regalos, también comienza una noche especial que me gustaría que guardaras con mucho cariño.No quiero adelantarme a lo que todavía está por llegar, así que dejaré que la medianoche tenga sus propias palabras.Gracias por estar en mi vida, por cada sonrisa, cada abrazo y cada momento que hemos compartido. Ojalá esta sea solo una de las muchas Navidades que nos queden por vivir juntos. ',
    signature: 'Te amo muchísimo, mi amor. Andreé'
  }
};
