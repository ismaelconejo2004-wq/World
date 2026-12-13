// Cultura japonesa: temas cortos para leer, con palabras clave y preguntas de comprensión.
// Tema:     { id, cat, icon, title, text: [párrafos], words, tip, quiz }
// Palabra:  [japonés, rōmaji Hepburn, significado, nota de uso/registro?, furigana (obligatoria si hay kanji)]
// Pregunta: [pregunta, respuesta correcta, [tres respuestas falsas], por qué]
export default [
  {
    id: 'ojigi', cat: 'Etiqueta', icon: '🙇', title: 'La reverencia y las tarjetas',
    text: [
      'En Japón se saluda con una inclinación (お辞儀, ojigi) en vez de con besos o abrazos. Cuanto más profunda y larga, más respeto: unos 15° para un saludo ligero, unos 30° ante clientes o superiores y unos 45° para una disculpa seria o un agradecimiento profundo.',
      'Con extranjeros a veces se da la mano, a menudo con una pequeña inclinación a la vez.',
      'Las tarjetas de visita (名刺, meishi) se dan y se reciben con las dos manos. Se leen con atención y se dejan sobre la mesa durante la reunión: guardarlas enseguida en el bolsillo se ve como una falta de respeto.',
    ],
    words: [
      ['お辞儀', 'ojigi', 'Reverencia, inclinación', '', 'おじぎ'],
      ['名刺', 'meishi', 'Tarjeta de visita', '', 'めいし'],
      ['よろしくお願いします', 'yoroshiku onegaishimasu', 'Encantado; cuento contigo', 'Se dice al presentarse y al pedir algo. Sin traducción exacta.', 'よろしくおねがいします'],
      ['すみません', 'sumimasen', 'Perdón; disculpe; gracias', 'Sirve para llamar la atención, disculparse y agradecer una molestia.'],
    ],
    tip: 'Si dudas, una pequeña inclinación de cabeza al dar las gracias o al saludar nunca está de más.',
    quiz: [
      ['¿Qué haces con un 名刺 que te acaban de dar en una reunión?', 'Leerlo y dejarlo sobre la mesa', ['Guardarlo enseguida en el bolsillo', 'Escribir notas en él', 'Doblarlo y guardarlo en la cartera'], 'La tarjeta representa a la persona: se trata con cuidado durante toda la reunión.'],
      ['¿Qué indica una reverencia más profunda?', 'Más respeto o una disculpa más seria', ['Que tienes prisa', 'Que eres más joven', 'Que te despides para siempre'], 'Un saludo ligero ronda los 15°; una disculpa seria, unos 45°.'],
    ],
  },
  {
    id: 'casa', cat: 'Costumbres', icon: '👞', title: 'Zapatos fuera',
    text: [
      'Al entrar en una casa japonesa te quitas los zapatos en el 玄関 (genkan), la entrada, que está a un nivel más bajo que el resto del suelo, y los dejas con la punta hacia la puerta. Lo mismo ocurre en templos, ryokan, escuelas y algunos restaurantes.',
      'Dentro se usan zapatillas (スリッパ), pero se quitan para pisar el 畳 (tatami), las esteras de paja. El baño tiene sus propias zapatillas: no salgas con ellas puestas.',
      'Al entrar en casa ajena se dice お邪魔します (ojama shimasu, «perdón por la molestia»). Quien vuelve a su casa dice ただいま («ya estoy aquí»), y quien está dentro responde おかえりなさい («bienvenido a casa»).',
    ],
    words: [
      ['玄関', 'genkan', 'Recibidor, entrada', '', 'げんかん'],
      ['畳', 'tatami', 'Tatami', 'Las habitaciones se miden en tatamis: «una habitación de seis tatamis».', 'たたみ'],
      ['お邪魔します', 'ojama shimasu', 'Con permiso (al entrar en casa ajena)', 'Al irte: お邪魔しました.', 'おじゃまします'],
      ['ただいま', 'tadaima', 'Ya estoy en casa', 'Respuesta: おかえりなさい.'],
    ],
    tip: 'Lleva calcetines sin agujeros si vas de visita: es casi seguro que te descalzarás.',
    quiz: [
      ['¿Qué se pisa sin zapatillas?', 'El tatami', ['El genkan', 'El pasillo', 'La cocina'], 'Las zapatillas se quitan antes de pisar las esteras de tatami.'],
      ['Vuelves a casa. ¿Qué dices al entrar?', 'ただいま', ['おかえりなさい', 'お邪魔します', 'いただきます'], 'おかえりなさい lo responde quien ya estaba en casa.'],
    ],
  },
  {
    id: 'shogatsu', cat: 'Fiestas', icon: '🎍', title: 'El Año Nuevo',
    text: [
      'Japón celebra el Año Nuevo (お正月, oshōgatsu) el 1 de enero desde que adoptó el calendario gregoriano en 1873. Es la fiesta familiar más importante del año.',
      'En Nochevieja (大晦日, ōmisoka) se cenan fideos de alforfón, los 年越しそば, cuya longitud simboliza una vida larga, y a medianoche los templos budistas tocan la campana 108 veces.',
      'En los primeros días del año se hace la primera visita a un santuario o templo (初詣, hatsumōde), se come la おせち料理 (osechi ryōri), servida en cajas lacadas, y los niños reciben お年玉 (otoshidama), dinero en un sobre. Las postales de felicitación (年賀状) se reparten justo el 1 de enero.',
    ],
    words: [
      ['あけましておめでとうございます', 'akemashite omedetō gozaimasu', 'Feliz año nuevo', 'Solo a partir del 1 de enero.'],
      ['大晦日', 'ōmisoka', 'Nochevieja', '', 'おおみそか'],
      ['初詣', 'hatsumōde', 'Primera visita del año a un santuario', '', 'はつもうで'],
      ['お年玉', 'otoshidama', 'Dinero de Año Nuevo para los niños', '', 'おとしだま'],
    ],
    tip: 'Antes del 1 de enero no se dice «feliz año nuevo»: al despedirte en diciembre, di よいお年を («que pases un buen fin de año»).',
    quiz: [
      ['¿Qué se cena en Nochevieja?', 'Fideos de alforfón (年越しそば)', ['Ramen picante', 'Pastel de luna', 'Sushi de atún'], 'Los fideos largos simbolizan una vida larga.'],
      ['¿Qué es el 初詣?', 'La primera visita del año a un santuario o templo', ['El primer sueño del año', 'Una postal de felicitación', 'El dinero que reciben los niños'], '初 significa «primero»; las postales son 年賀状 y el dinero, お年玉.'],
    ],
  },
  {
    id: 'hanami', cat: 'Fiestas', icon: '🌸', title: 'Hanami y las estaciones',
    text: [
      '花見 (hanami) es contemplar la flor del cerezo (桜, sakura). En Tokio florece entre finales de marzo y principios de abril, y amigos, familias y compañeros de trabajo hacen picnics bajo los árboles.',
      'Las noticias siguen el «frente de los cerezos» (桜前線), que avanza de sur a norte: de Okinawa, en enero, a Hokkaidō, en mayo. La flor dura apenas una semana y simboliza la belleza de lo pasajero.',
      'El curso escolar y el año fiscal empiezan en abril, así que el sakura se asocia también a los comienzos. Las estaciones están muy presentes en la cultura: en otoño se sale a ver las hojas rojas (紅葉, kōyō).',
    ],
    words: [
      ['花見', 'hanami', 'Contemplar los cerezos en flor', 'Literalmente «mirar flores».', 'はなみ'],
      ['桜', 'sakura', 'Cerezo; flor del cerezo', '', 'さくら'],
      ['紅葉', 'kōyō', 'Hojas rojas de otoño', 'Los mismos kanji también se leen もみじ (momiji), «arce».', 'こうよう'],
      ['季節', 'kisetsu', 'Estación del año', '', 'きせつ'],
    ],
    tip: 'Para un hanami popular hay que llegar pronto a coger sitio con una lona. Llévate la basura: en los parques japoneses hay muy pocas papeleras.',
    quiz: [
      ['¿Hacia dónde avanza el frente de los cerezos?', 'De sur a norte', ['De norte a sur', 'De la costa al interior', 'De oeste a este'], 'Empieza en Okinawa en enero y termina en Hokkaidō en mayo.'],
      ['¿Por qué el sakura se asocia a los comienzos?', 'El curso escolar y el laboral empiezan en abril', ['Porque florece el 1 de enero', 'Porque es la flor del emperador', 'Porque se planta al nacer un niño'], 'La flor coincide con las ceremonias de entrada al colegio y a la empresa.'],
    ],
  },
  {
    id: 'mesa', cat: 'Comida y mesa', icon: '🍱', title: 'En la mesa',
    text: [
      'Antes de comer se juntan las manos y se dice いただきます («lo recibo con gratitud»); al terminar, ごちそうさまでした. Se agradece a quien ha cocinado y a los propios alimentos.',
      'Con los palillos (箸, hashi) no se clava nada de pie en el arroz ni se pasa comida de palillo a palillo: las dos cosas recuerdan a los ritos funerarios. Cuando no los uses, déjalos en el reposapalillos.',
      'Sorber los fideos (ramen, soba) es normal e incluso muestra que te gustan. Puedes levantar el cuenco de arroz o de sopa de miso hasta la boca.',
      'En Japón no se deja propina: el buen servicio va incluido, y dejar dinero puede crear confusión.',
    ],
    words: [
      ['いただきます', 'itadakimasu', 'Antes de comer: «lo recibo»', 'Se dice siempre, aunque comas solo.'],
      ['ごちそうさまでした', 'gochisōsama deshita', 'Gracias por la comida (al terminar)', 'También al salir de un restaurante, dirigido al personal.'],
      ['箸', 'hashi', 'Palillos', '', 'はし'],
      ['お会計', 'okaikei', 'La cuenta', 'お会計お願いします: «la cuenta, por favor».', 'おかいけい'],
    ],
    tip: 'Para pedir la cuenta sin hablar, cruza los dedos índices formando una X. Y no dejes propina en la mesa: probablemente te persigan para devolvértela.',
    quiz: [
      ['¿Qué está mal visto en la mesa?', 'Pasar comida de palillo a palillo', ['Sorber los fideos', 'Levantar el cuenco de arroz', 'Decir いただきます'], 'Recuerda al rito funerario de pasar los huesos tras la incineración.'],
      ['¿Qué haces con la propina?', 'No se deja', ['Un 10 % en la mesa', 'Un billete dentro de la cuenta', 'Se da solo al cocinero'], 'En Japón el servicio va incluido y la propina no es costumbre.'],
    ],
  },
  {
    id: 'onsen', cat: 'Costumbres', icon: '♨️', title: 'Onsen y baños públicos',
    text: [
      'Por su actividad volcánica, Japón tiene miles de fuentes termales (温泉, onsen), y en las ciudades hay baños públicos de barrio (銭湯, sentō). Bañarse en ellos es un ritual de relajación y también social.',
      'Hombres y mujeres se bañan por separado y sin bañador. Antes de entrar en el agua hay que lavarse a fondo sentado en las duchas. La toallita pequeña no se mete en el agua (muchos la ponen sobre la cabeza) y el pelo largo se recoge.',
      'Muchos establecimientos no admiten tatuajes, por su vieja asociación con la mafia. Algunos dejan taparlos con parches o tienen baños privados que se alquilan por turnos.',
    ],
    words: [
      ['温泉', 'onsen', 'Fuente termal', '', 'おんせん'],
      ['銭湯', 'sentō', 'Baño público de barrio', '', 'せんとう'],
      ['男', 'otoko', 'Hombre', 'En la cortina de la entrada; suele ser azul.', 'おとこ'],
      ['女', 'onna', 'Mujer', 'En la cortina de la entrada; suele ser roja.', 'おんな'],
    ],
    tip: 'Aprende a reconocer 男 y 女: no te fíes solo del color de la cortina, que a veces se intercambian de día en día.',
    quiz: [
      ['¿Qué hay que hacer antes de entrar en el agua?', 'Lavarse a fondo en las duchas', ['Ponerse el bañador', 'Meter la toalla en el agua', 'Ducharse después, al salir'], 'La bañera es para relajarse, no para lavarse: se entra ya limpio.'],
      ['¿Qué significa el kanji 女 en la cortina?', 'Mujeres', ['Hombres', 'Salida', 'Agua caliente'], '男 es «hombre» y 女, «mujer».'],
    ],
  },
  {
    id: 'keigo', cat: 'Lengua y sociedad', icon: '🎎', title: 'Keigo y leer el ambiente',
    text: [
      'El 敬語 (keigo) es el lenguaje de cortesía. Incluye las formas en です/ます (丁寧語), el lenguaje de respeto, que eleva las acciones del otro (いらっしゃる en lugar de いる), y el de modestia, que rebaja las propias (参る en lugar de 行く). En las tiendas oirás mucho いらっしゃいませ, «bienvenido».',
      'También se distingue entre 内 (uchi, «los de dentro»: tu familia, tu empresa) y 外 (soto, «los de fuera»). Ante un cliente, hablas de tu propio jefe sin honoríficos.',
      '空気を読む (kūki o yomu, «leer el aire») es intuir lo que los demás piensan sin que lo digan. Los rechazos suelen ser indirectos: un ちょっと… («es que…») dejado a medias significa a menudo «no».',
    ],
    words: [
      ['敬語', 'keigo', 'Lenguaje de cortesía', '', 'けいご'],
      ['いらっしゃいませ', 'irasshaimase', 'Bienvenido (en tiendas y restaurantes)', 'No hace falta responder: basta un gesto o una sonrisa.'],
      ['空気を読む', 'kūki o yomu', 'Leer el ambiente', 'Quien no lo hace es «KY» (空気読めない).', 'くうきをよむ'],
      ['ちょっと', 'chotto', 'Un poco; «es que…»', 'Dicho con duda tras una invitación, suele ser un «no» amable.'],
    ],
    tip: 'Si te invitan y respondes ちょっと… con una pausa, se entenderá como un no educado: no hace falta dar más explicaciones.',
    quiz: [
      ['Invitas a alguien y responde «ちょっと…». ¿Qué suele significar?', 'Que no puede o no quiere, dicho con suavidad', ['Que llegará un poco tarde', 'Que acepta encantado', 'Que quiere un poco más de información'], 'Los rechazos indirectos evitan incomodar al otro.'],
      ['Hablas con un cliente sobre tu jefe. ¿Cómo lo haces?', 'Sin honoríficos, porque es de tu grupo (内)', ['Con el máximo de honoríficos', 'Llamándolo por su nombre de pila', 'En inglés'], 'Ante los de fuera (外) te rebajas tú y tu grupo, jefe incluido.'],
    ],
  },
  {
    id: 'escritura', cat: 'Historia y lengua', icon: '📜', title: 'Tres escrituras, una historia',
    text: [
      'Los kanji (漢字, «caracteres de los Han») llegaron de China, en gran parte a través de Corea, hacia el siglo V. Como el japonés es una lengua muy distinta del chino, se crearon dos silabarios a partir de kanji simplificados.',
      'El katakana nació de fragmentos de kanji que los monjes usaban para anotar textos budistas; el hiragana, de formas cursivas. En la época Heian (794-1185) el hiragana se asoció a las damas de la corte: La historia de Genji (源氏物語), escrita por Murasaki Shikibu hacia el año 1000, es una de las primeras novelas del mundo.',
      'Hoy se combinan los tres: kanji para las raíces, hiragana para la gramática y katakana para palabras extranjeras y énfasis. Muchos kanji tienen dos lecturas: la on’yomi, de origen chino (山 = さん en 富士山), y la kun’yomi, japonesa (山 = やま, «montaña»).',
    ],
    words: [
      ['漢字', 'kanji', 'Caracteres chinos', '', 'かんじ'],
      ['ひらがな', 'hiragana', 'Hiragana'],
      ['カタカナ', 'katakana', 'Katakana'],
      ['源氏物語', 'genji monogatari', 'La historia de Genji', '', 'げんじものがたり'],
    ],
    tip: 'Cuando veas una palabra en katakana, prueba a leerla en voz alta: muchas veces es una palabra inglesa o europea disfrazada (コーヒー, kōhī, café).',
    quiz: [
      ['¿Para qué se usa sobre todo el katakana?', 'Para palabras extranjeras y énfasis', ['Para la gramática', 'Para los nombres japoneses antiguos', 'Solo para los números'], 'La gramática (partículas, terminaciones) va en hiragana.'],
      ['¿Qué es la lectura kun’yomi de un kanji?', 'La lectura japonesa nativa', ['La lectura de origen chino', 'La forma de escribirlo a mano', 'Su significado en inglés'], 'En 山, やま es kun’yomi y さん (de 富士山), on’yomi.'],
    ],
  },
];
