// Cultura sueca: temas cortos para leer, con palabras clave y preguntas de comprensión.
// Tema:     { id, cat, icon, title, text: [párrafos], words, tip, quiz }
// Palabra:  [sueco, pronunciación aproximada (tilde = sílaba tónica, como en el resto del curso), significado, nota de uso?]
// Pregunta: [pregunta, respuesta correcta, [tres respuestas falsas], por qué]
export default [
  {
    id: 'fika', cat: 'Costumbres', icon: '☕', title: 'Fika',
    text: [
      'Fika es tomar un café (o un té) con algo dulce, solo o en compañía, y sobre todo hacer una pausa. Es a la vez sustantivo y verbo: Ska vi fika? («¿Hacemos una fika?»). En muchos trabajos hay fika a media mañana y a media tarde.',
      'El clásico es el kanelbulle, el bollo de canela, que tiene su propio día: el 4 de octubre. También son típicos el kardemummabulle (de cardamomo) y las chokladbollar, bolitas de chocolate y avena.',
      'Suecia está entre los países que más café toman por persona del mundo, y la fika es la excusa social perfecta para charlar con compañeros y amigos.',
    ],
    words: [
      ['fika', 'fíi-ka', 'Pausa para el café; tomar café', 'Sirve también para quedar: Vi kan fika nån gång («Podemos tomar un café algún día»).'],
      ['kanelbulle', 'ka-néel-bu-le', 'Bollo de canela'],
      ['kaffe', 'ká-fe', 'Café', 'En kopp kaffe: «una taza de café». La a es corta porque le siguen dos consonantes (ff).'],
      ['Ska vi fika?', 'ska vi fíi-ka', '¿Tomamos un café?', 'Informal y muy frecuente.'],
    ],
    tip: 'Si en el trabajo te invitan a la fika, ve aunque no tengas hambre: es un momento social importante para conocer a la gente.',
    quiz: [
      ['¿Qué es exactamente la fika?', 'Una pausa con café y algo dulce, a menudo en compañía', ['Un desayuno completo', 'Una cena de Navidad', 'Una bebida alcohólica'], 'Lo importante no es el café sino la pausa y la conversación.'],
      ['¿Cuándo es el día del bollo de canela?', 'El 4 de octubre', ['El 13 de diciembre', 'El día de Midsommar', 'El 1 de mayo'], 'Kanelbullens dag se celebra desde 1999.'],
    ],
  },
  {
    id: 'midsommar', cat: 'Fiestas', icon: '🌼', title: 'Midsommar',
    text: [
      'La víspera de San Juan, midsommarafton, se celebra el viernes entre el 19 y el 25 de junio, cerca del día más largo del año; en el norte el sol apenas se pone. Para muchos suecos es la fiesta más importante después de la Navidad.',
      'Se adorna con hojas y flores un gran poste en forma de cruz con dos aros, la midsommarstång, y se baila a su alrededor. La canción más famosa es Små grodorna («las ranitas»), en la que se salta imitando ranas.',
      'El menú típico es arenque en escabeche (sill) con patatas nuevas, eneldo y nata agria, y de postre, fresas. Se brinda con snaps entre canciones. Muchas chicas se hacen coronas de flores, y la tradición dice que si duermes con siete flores distintas bajo la almohada soñarás con tu futura pareja.',
    ],
    words: [
      ['midsommar', 'mí-som-ar', 'San Juan, mitad del verano'],
      ['jordgubbar', 'yúurd-gu-bar', 'Fresas', 'Singular: en jordgubbe.'],
      ['färskpotatis', 'férsk-po-táa-tis', 'Patatas nuevas'],
      ['blomkrans', 'blóm-krans', 'Corona de flores'],
    ],
    tip: 'Las grandes ciudades se quedan medio vacías: la gente se va al campo o a la casita de verano. Si estás en Suecia, apúntate a una celebración al aire libre.',
    quiz: [
      ['¿Qué día se celebra midsommarafton?', 'El viernes entre el 19 y el 25 de junio', ['Siempre el 24 de junio', 'El primer domingo de julio', 'El 21 de junio, sea el día que sea'], 'Desde 1953 es siempre en viernes, para tener el fin de semana libre.'],
      ['¿Qué se hace alrededor de la midsommarstång?', 'Bailar y cantar, por ejemplo Små grodorna', ['Encender una hoguera', 'Lanzar fuegos artificiales', 'Pescar cangrejos'], 'El baile en corro imitando ranas es la imagen más típica de la fiesta.'],
    ],
  },
  {
    id: 'lucia', cat: 'Fiestas', icon: '🕯️', title: 'Lucia y la Navidad',
    text: [
      'El 13 de diciembre, en plena oscuridad del invierno, se celebra Lucia: una procesión (luciatåg) encabezada por una persona con una corona de velas, seguida de acompañantes con túnicas blancas, «chicos estrella» (stjärngossar) y duendecillos, todos cantando. Se comen lussekatter, bollos de azafrán en forma de S, y pepparkakor, galletas de jengibre.',
      'El gran día de la Navidad es Nochebuena, julafton (24 de diciembre). Se come el julbord, un bufé con jamón de Navidad, albóndigas, arenque y arroz con leche, y se bebe glögg, vino caliente con especias.',
      'A las tres de la tarde muchas familias ven en la tele Kalle Anka (el Pato Donald) y sus amigos, unos dibujos de Disney que se emiten cada Nochebuena desde hace más de sesenta años.',
    ],
    words: [
      ['God jul', 'guud yuul', 'Feliz Navidad'],
      ['julafton', 'yúul-af-ton', 'Nochebuena'],
      ['lussekatt', 'lú-se-kat', 'Bollo de azafrán de Lucia'],
      ['glögg', 'glœg', 'Vino caliente con especias', 'También existe sin alcohol (alkoholfri glögg).'],
    ],
    tip: 'En Suecia los regalos se abren el 24 por la tarde, a menudo entregados por el jultomte, el Papá Noel sueco.',
    quiz: [
      ['¿Cuál es el día principal de la Navidad sueca?', 'El 24 de diciembre, julafton', ['El 25 de diciembre', 'El 13 de diciembre', 'El 6 de enero'], 'La cena, los regalos y el Pato Donald de la tele son el 24.'],
      ['¿Qué lleva la persona que encabeza el luciatåg?', 'Una corona de velas', ['Un sombrero de copa', 'Una máscara de reno', 'Una antorcha'], 'Las velas simbolizan la luz en la época más oscura del año.'],
    ],
  },
  {
    id: 'lagom', cat: 'Sociedad', icon: '⚖️', title: 'Lagom y la ley de Jante',
    text: [
      'Lagom significa «lo justo, ni mucho ni poco». Se usa a diario (lagom varmt, «templado, justo como debe estar») y resume un ideal de moderación y equilibrio que muchos suecos sienten como propio.',
      'Jantelagen, «la ley de Jante», viene de una novela de 1933 del escritor danés-noruego Aksel Sandemose, sobre un pueblo ficticio donde nadie debe creerse mejor que los demás. Hoy se usa para hablar del rechazo a presumir o a destacar demasiado.',
      'En la práctica, la modestia y el consenso están bien vistos: en el trabajo las decisiones se toman tras mucha discusión, y la jerarquía es poco visible.',
    ],
    words: [
      ['lagom', 'láa-gom', 'Lo justo, en su medida', 'No tiene traducción exacta: Det är lagom = «Está bien así».'],
      ['jantelagen', 'yán-te-laa-gen', 'La ley de Jante'],
      ['mysig', 'mýy-sig', 'Acogedor/a', 'Ett mysigt café: «un café acogedor» (-t con ett).'],
      ['lugnt', 'lugnt', 'Tranquilo; tranquilamente', 'Det är lugnt: «no pasa nada, tranquilo».'],
    ],
    tip: 'Hablar de tus logros sin modestia o de cuánto ganas suele caer mal. Mejor dejar que otros te elogien.',
    quiz: [
      ['¿Qué significa lagom?', 'Lo justo, ni mucho ni poco', ['Muy grande', 'Rápido', 'Gratis'], 'Es una de las palabras más típicas del sueco y de su manera de vivir.'],
      ['¿De dónde viene la ley de Jante?', 'De una novela de 1933 de Aksel Sandemose', ['De una ley del Parlamento sueco', 'De la Biblia', 'De un refrán vikingo'], 'Jante es el pueblo ficticio de la novela.'],
    ],
  },
  {
    id: 'allemansratt', cat: 'Naturaleza', icon: '🌲', title: 'El derecho de acceso a la naturaleza',
    text: [
      'El allemansrätten («el derecho de todos») permite caminar, bañarse, acampar una noche y recoger setas, bayas y flores silvestres en la naturaleza, también en terrenos privados. Está recogido en la Constitución desde 1994.',
      'La regla de oro es inte störa, inte förstöra: no molestar, no destruir. No se acampa a la vista de una casa, no se enciende fuego si hay riesgo de incendio y no se cortan árboles vivos.',
      'Salir a la naturaleza (friluftsliv) es muy popular: muchas familias tienen una casita de verano (sommarstuga), y a finales del verano y en otoño se recogen arándanos y rebozuelos.',
    ],
    words: [
      ['allemansrätten', 'á-le-mans-ret-en', 'Derecho de acceso a la naturaleza'],
      ['naturen', 'na-túu-ren', 'La naturaleza', 'Forma definida de natur (en): -en al final.'],
      ['sommarstuga', 'só-mar-stuu-ga', 'Casita de verano'],
      ['kantarell', 'kan-ta-rél', 'Rebozuelo (seta)'],
    ],
    tip: 'Puedes plantar tu tienda una noche casi en cualquier sitio, pero lejos de las casas, y llévate toda la basura.',
    quiz: [
      ['¿Qué permite el allemansrätten?', 'Acampar una noche y recoger bayas también en terreno privado', ['Cazar libremente', 'Talar árboles para hacer fuego', 'Construir una cabaña donde quieras'], 'Siempre que no molestes ni destruyas: inte störa, inte förstöra.'],
      ['¿Qué significa inte störa, inte förstöra?', 'No molestar, no destruir', ['No correr, no gritar', 'No pescar, no cazar', 'No entrar, no salir'], 'Es el resumen de las obligaciones que acompañan a este derecho.'],
    ],
  },
  {
    id: 'du', cat: 'Lengua y sociedad', icon: '🗣️', title: 'Aquí todos nos tuteamos',
    text: [
      'Hasta los años 60 dirigirse a alguien en sueco era complicado: se usaban títulos en tercera persona («¿Desea el señor director un café?»). La du-reformen, la «reforma del tú», lo cambió. Un hito fue 1967, cuando el nuevo director general de Sanidad, Bror Rexed, anunció que trataría de du a todo su personal; en pocos años la costumbre se extendió.',
      'Hoy se tutea a casi todo el mundo: profesores, médicos, jefes, desconocidos e incluso ministros. El ni de cortesía, como nuestro «usted», apenas se usa; la gran excepción es la familia real.',
      'Los nombres de pila se usan en el trabajo y en la escuela: a los profesores se les llama por su nombre.',
    ],
    words: [
      ['du', 'duu', 'Tú', 'Con cualquiera, también con desconocidos.'],
      ['ni', 'nii', 'Vosotros; usted (raro)', 'Hoy casi solo como plural.'],
      ['tack', 'tak', 'Gracias', 'Se dice muchísimo: tack för senast, «gracias por la última vez», al volver a ver a alguien.'],
      ['ursäkta', 'úu-shek-ta', 'Perdón, disculpe'],
    ],
    tip: 'No uses ni para ser educado con un adulto: a muchos suecos les suena distante o incluso anticuado. Un du con tack basta.',
    quiz: [
      ['¿Cómo te diriges a tu médico en Suecia?', 'Con du, y a menudo por su nombre', ['Con ni y su apellido', 'Con «doctor» en tercera persona', 'Solo con un gesto'], 'Tras la du-reformen, el tuteo es lo normal en casi todas las situaciones.'],
      ['¿Con quién se sigue usando un trato formal?', 'Con la familia real', ['Con los profesores', 'Con los ministros', 'Con los jefes'], 'Es prácticamente la única excepción al tuteo general.'],
    ],
  },
  {
    id: 'kraftskiva', cat: 'Comida y mesa', icon: '🦞', title: 'Cangrejos, arenque y albóndigas',
    text: [
      'En agosto se celebran las kräftskivor, fiestas de cangrejos de río: se comen fríos, cocidos con eneldo, con gorros de papel, farolillos con forma de luna y canciones para brindar con snaps.',
      'El arenque (sill) no falta en ninguna fiesta, en escabeche con mostaza, cebolla o eneldo. El famoso surströmming, arenque del Báltico fermentado con un olor fortísimo, se estrena tradicionalmente el tercer jueves de agosto y se come al aire libre en pan plano con patata y cebolla.',
      'Otros clásicos: köttbullar (albóndigas) con puré, salsa de nata y mermelada de arándano rojo (lingonsylt), y el pan crujiente knäckebröd con mantequilla y queso para desayunar.',
    ],
    words: [
      ['kräftskiva', 'kréft-shii-va', 'Fiesta de cangrejos de río'],
      ['sill', 'sil', 'Arenque en escabeche'],
      ['köttbullar', 'chœ́t-bu-lar', 'Albóndigas', 'Singular: en köttbulle.'],
      ['lingonsylt', 'líng-on-sylt', 'Mermelada de arándano rojo'],
    ],
    tip: 'Si te ofrecen surströmming, ábrelo al aire libre y lejos de la ropa: la lata está a presión y el olor dura.',
    quiz: [
      ['¿Qué se come en una kräftskiva?', 'Cangrejos de río', ['Albóndigas con puré', 'Bollos de azafrán', 'Salmón ahumado'], 'Kräfta es «cangrejo de río» y skiva, aquí, «fiesta».'],
      ['¿Con qué se acompañan las köttbullar?', 'Puré, salsa de nata y mermelada de arándano rojo', ['Arroz y salsa de soja', 'Patatas fritas y kétchup', 'Pan con aceite'], 'El toque dulce del lingonsylt es la clave del plato.'],
    ],
  },
  {
    id: 'vardag', cat: 'Costumbres', icon: '🏠', title: 'Vida cotidiana',
    text: [
      'En las casas suecas los zapatos se quitan en la entrada, también cuando vas de visita: con la nieve y el barro del invierno, es lo lógico.',
      'En farmacias, bancos o mostradores se coge un número (kölapp) y se espera el turno. Colarse está muy mal visto. La puntualidad importa: si vas a llegar cinco minutos tarde, se avisa.',
      'Las bebidas con más de un 3,5 % de alcohol solo se venden en el Systembolaget, la cadena estatal, con horario limitado y desde los 20 años (en bares y restaurantes, desde los 18). Y Suecia es de los países que menos efectivo usan: en muchas tiendas se paga con tarjeta o con Swish, la app de pagos por móvil.',
    ],
    words: [
      ['kölapp', 'chœ́-lap', 'Número de turno', 'Ta en kölapp: «coge número».'],
      ['hallen', 'há-len', 'El recibidor', 'Forma definida de hall (en).'],
      ['swisha', 'sví-sha', 'Pagar con Swish', 'Verbo: Jag swishar dig! («Te hago un Swish»).'],
      ['välkommen', 'vél-kom-en', 'Bienvenido/a'],
    ],
    tip: 'Al entrar en una tienda o una consulta, busca la máquina de números antes de ponerte a esperar: si no coges número, nadie te atenderá.',
    quiz: [
      ['¿Dónde se compra vino en Suecia?', 'En el Systembolaget', ['En cualquier supermercado', 'En las gasolineras', 'En las farmacias'], 'Es un monopolio estatal para bebidas de más del 3,5 %.'],
      ['¿Qué es un kölapp?', 'Un número para esperar tu turno', ['Una tarjeta de transporte', 'Un tique de aparcamiento', 'Un tipo de pan'], 'Kö es «cola» y lapp, «papelito».'],
    ],
  },
];
