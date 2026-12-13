// Cultura coreana: temas cortos para leer, con palabras clave y preguntas de comprensión.
// Tema:     { id, cat, icon, title, text: [párrafos], words, tip, quiz }
// Palabra:  [coreano, romanización revisada, significado, nota de uso/registro?]
// Pregunta: [pregunta, respuesta correcta, [tres respuestas falsas], por qué]
export default [
  {
    id: 'mesa', cat: 'Comida y mesa', icon: '🍚', title: 'La mesa coreana',
    text: [
      'Una comida coreana gira en torno al arroz (밥) y a varios acompañamientos pequeños, los 반찬 (banchan), que se ponen en el centro y se comparten. En los restaurantes los banchan suelen ser gratis y se pueden pedir otra vez.',
      'Se come con cuchara y palillos metálicos (수저, sujeo): la cuchara para el arroz y la sopa, los palillos para los acompañamientos. Al contrario que en Japón, el cuenco de arroz no se levanta de la mesa.',
      'Antes de comer se dice 잘 먹겠습니다 («voy a comer bien») y al terminar, 잘 먹었습니다. Si comes con personas mayores, espera a que la de más edad empiece.',
    ],
    words: [
      ['밥', 'bap', 'Arroz cocido; también «comida»', '밥 먹었어요? («¿Has comido?») se usa casi como saludo.'],
      ['반찬', 'banchan', 'Acompañamientos', 'Se comparten: no hace falta un plato propio.'],
      ['수저', 'sujeo', 'Cuchara y palillos (el juego)'],
      ['잘 먹겠습니다', 'jal meokgetseumnida', 'Que aproveche (antes de comer)', 'Cortés. Se dice sobre todo cuando otro invita o cocina.'],
    ],
    tip: 'No claves los palillos ni la cuchara de pie en el arroz: recuerda a las ofrendas de los ritos a los difuntos. Déjalos apoyados en la mesa.',
    quiz: [
      ['¿Qué pasa con los banchan en un restaurante?', 'Se comparten y suelen poder pedirse otra vez gratis', ['Se pagan uno a uno', 'Solo los come el invitado de honor', 'Cada comensal recibe los suyos en un plato aparte'], 'Los banchan van al centro de la mesa, son para todos y normalmente se reponen sin coste.'],
      ['¿Qué dices al terminar de comer?', '잘 먹었습니다', ['잘 먹겠습니다', '안녕히 가세요', '괜찮아요'], '잘 먹겠습니다 es antes de comer (futuro, -겠-); 잘 먹었습니다, después (pasado, -었-).'],
    ],
  },
  {
    id: 'edad', cat: 'Sociedad', icon: '🙇', title: 'Edad, jerarquía y honoríficos',
    text: [
      'En Corea la edad marca cómo hablas con alguien. Por eso es habitual que al conocerte te pregunten el año de nacimiento: sirve para saber quién es mayor y qué registro usar.',
      'Con desconocidos y mayores se usa el habla cortés, 존댓말 (jondaenmal), como las formas en -요. El habla informal, 반말 (banmal), se reserva para amigos de tu edad, gente más joven o cuando el otro te lo propone.',
      'Con alguien mayor no se suele usar el nombre a secas, sino términos de parentesco: un chico llama 형 (hyeong) a un amigo mayor y 누나 (nuna) a una amiga mayor; una chica dice 오빠 (oppa) y 언니 (eonni). En clase o en el trabajo se habla de 선배 (seonbae, el veterano) y 후배 (hubae, el recién llegado).',
      'Desde junio de 2023 la ley usa la edad internacional (만 나이). La forma tradicional, en la que naces con un año y sumas otro cada 1 de enero, ya no es oficial, aunque aún se oye.',
    ],
    words: [
      ['존댓말', 'jondaenmal', 'Habla cortés', 'La opción segura con cualquier adulto que no conoces.'],
      ['반말', 'banmal', 'Habla informal', 'Usarla sin permiso con alguien mayor resulta maleducado.'],
      ['선배', 'seonbae', 'Veterano/a (en clase o trabajo)', 'Con respeto: 선배님.'],
      ['언니', 'eonni', 'Hermana mayor (lo dice una chica)', 'También a amigas mayores o, con confianza, a una camarera.'],
    ],
    tip: 'Al dar o recibir algo de una persona mayor (una bebida, un regalo, una tarjeta), usa las dos manos. Si bebes alcohol con alguien mayor, gira un poco la cabeza al beber.',
    quiz: [
      ['Una chica habla de una amiga dos años mayor. ¿Cómo la llama?', '언니 (eonni)', ['누나 (nuna)', '오빠 (oppa)', '후배 (hubae)'], 'Las chicas dicen 언니 a una mujer mayor; 누나 lo dicen los chicos.'],
      ['¿Con quién es normal hablar en 반말?', 'Con amigos de tu edad o más jóvenes', ['Con tu jefe', 'Con un dependiente al que no conoces', 'Con los abuelos de un amigo'], 'El habla informal es para la confianza entre iguales o con gente menor; con el resto se usa 존댓말.'],
    ],
  },
  {
    id: 'seollal', cat: 'Fiestas', icon: '🎊', title: 'Seollal, el Año Nuevo lunar',
    text: [
      '설날 (Seollal) es el Año Nuevo del calendario lunar, entre finales de enero y febrero. Son tres días festivos y mucha gente viaja a casa de su familia.',
      'Por la mañana los más jóvenes hacen una gran reverencia de rodillas (세배, sebae) a los mayores y les desean 새해 복 많이 받으세요 («que recibas mucha fortuna en el año nuevo»). A cambio reciben buenos consejos y dinero en un sobre (세뱃돈, sebaetdon).',
      'El plato típico es la sopa de rodajas de pastel de arroz, 떡국 (tteokguk). Se dice que al tomarla cumples un año más.',
    ],
    words: [
      ['설날', 'seollal', 'Año Nuevo lunar'],
      ['새해 복 많이 받으세요', 'saehae bok mani badeuseyo', 'Feliz año nuevo', 'La felicitación de estas fechas; vale también el 1 de enero.'],
      ['세배', 'sebae', 'Reverencia de Año Nuevo a los mayores'],
      ['떡국', 'tteokguk', 'Sopa de pastel de arroz'],
    ],
    tip: 'Si te invitan a una casa en estas fiestas, lleva un regalo práctico (fruta buena, un lote de productos) y entrégalo con las dos manos.',
    quiz: [
      ['¿Qué se come en Seollal?', '떡국, sopa de pastel de arroz', ['송편, pastelitos de media luna', '김밥, rollos de arroz', '삼계탕, sopa de pollo con ginseng'], 'Tomar 떡국 en Año Nuevo simboliza cumplir un año más. El 송편 es de Chuseok.'],
      ['¿Qué es el 세배?', 'Una reverencia de los jóvenes a los mayores', ['Un baile en la calle', 'Una visita al templo budista', 'Un sobre con dinero'], 'Tras el 세배, los mayores dan el 세뱃돈, el dinero en sobre.'],
    ],
  },
  {
    id: 'chuseok', cat: 'Fiestas', icon: '🌕', title: 'Chuseok, la fiesta de la cosecha',
    text: [
      '추석 (Chuseok) se celebra el día 15 del octavo mes lunar, con luna llena, normalmente en septiembre u octubre. Son tres días festivos y, como en Seollal, millones de personas viajan a ver a su familia.',
      'Las familias preparan una mesa de ofrendas a los antepasados (차례, charye) y visitan y limpian sus tumbas (성묘, seongmyo).',
      'El dulce típico es el 송편 (songpyeon): pastelitos de arroz con forma de media luna, rellenos de sésamo, judías o castaña y cocidos al vapor sobre agujas de pino. Por todo esto a menudo se le llama el «Acción de Gracias coreano».',
    ],
    words: [
      ['추석', 'chuseok', 'Fiesta de la cosecha'],
      ['송편', 'songpyeon', 'Pastelito de arroz de Chuseok'],
      ['성묘', 'seongmyo', 'Visita a las tumbas familiares'],
      ['즐거운 추석 보내세요', 'jeulgeoun chuseok bonaeseyo', 'Feliz Chuseok', 'Literalmente «pasa un Chuseok alegre».'],
    ],
    tip: 'En Seollal y Chuseok muchas tiendas pequeñas cierran y trenes y autobuses van llenos: si viajas a Corea esos días, resérvalo con antelación.',
    quiz: [
      ['¿Qué forma tiene el 송편?', 'De media luna', ['De estrella', 'De pez', 'De flor de cerezo'], 'Se cuecen al vapor sobre agujas de pino, que les dan aroma.'],
      ['¿Qué se hace en el 성묘?', 'Visitar y limpiar las tumbas de la familia', ['Cocinar kimchi para el invierno', 'Ir de compras al mercado', 'Hacer una reverencia a los profesores'], 'Junto al 차례 (las ofrendas), es la forma de honrar a los antepasados en Chuseok.'],
    ],
  },
  {
    id: 'hangul', cat: 'Historia y lengua', icon: '📜', title: 'El hangul y el rey Sejong',
    text: [
      'El alfabeto coreano, 한글 (hangul), lo creó el rey Sejong el Grande y lo dio a conocer en 1446 con el texto 훈민정음 («los sonidos correctos para instruir al pueblo»). Antes se escribía con caracteres chinos, que muy poca gente sabía leer.',
      'Las consonantes dibujan la boca al pronunciarlas: ㄱ es la lengua tocando el fondo del paladar y ㅁ, la boca cerrada. Las vocales se forman con tres elementos: el cielo (un punto, hoy un trazo corto), la tierra (ㅡ) y el ser humano (ㅣ).',
      'Corea del Sur celebra el Día del Hangul (한글날) el 9 de octubre, y es festivo. Hoy casi todo se escribe en hangul; los caracteres chinos (한자, hanja) aparecen poco: en algunos nombres, en titulares o para distinguir palabras que suenan igual.',
    ],
    words: [
      ['한글', 'hangeul', 'Alfabeto coreano', 'En la app verás «hangul», la forma más extendida en español.'],
      ['세종대왕', 'sejong daewang', 'El rey Sejong el Grande', 'Aparece en el billete de 10 000 wones.'],
      ['한글날', 'hangeullal', 'Día del Hangul (9 de octubre)', 'Suena «hangeullal»: la ㄹ final se une a la siguiente.'],
      ['한자', 'hanja', 'Caracteres chinos usados en coreano'],
    ],
    tip: 'Cuando una consonante final va seguida de vocal, pasa a la sílaba siguiente: 한글이 se lee «han-geu-ri». Es la misma lógica de 한글날.',
    quiz: [
      ['¿Quién creó el hangul?', 'El rey Sejong el Grande', ['Un monje budista chino', 'Los misioneros europeos', 'El primer presidente de Corea del Sur'], 'Sejong lo presentó en 1446 para que todo el pueblo pudiera leer y escribir.'],
      ['¿Qué imitan las formas de las consonantes?', 'La posición de la boca y la lengua al pronunciarlas', ['Caracteres chinos simplificados', 'Letras del alfabeto latino', 'Las fases de la luna'], 'Por ejemplo, ㄱ dibuja la lengua contra el fondo del paladar.'],
    ],
  },
  {
    id: 'kimchi', cat: 'Comida y mesa', icon: '🥬', title: 'Kimchi y gimjang',
    text: [
      'El kimchi (김치) es verdura fermentada con sal, guindilla en polvo, ajo, jengibre y salsa de pescado. El más común es el de col china (배추김치), pero hay cientos de variedades, como el de rábano en dados (깍두기).',
      'A finales de otoño se hace el 김장 (gimjang): familias y vecinos preparan juntos grandes cantidades de kimchi para todo el invierno y lo reparten. En 2013 la UNESCO lo declaró Patrimonio Cultural Inmaterial.',
      'Muchas casas tienen una nevera solo para el kimchi (김치냉장고), que mantiene la temperatura justa para que fermente sin pasarse.',
    ],
    words: [
      ['김치', 'gimchi', 'Kimchi', 'En español se escribe «kimchi»; la romanización oficial es gimchi.'],
      ['배추김치', 'baechu-gimchi', 'Kimchi de col china'],
      ['깍두기', 'kkakdugi', 'Kimchi de rábano en dados'],
      ['김장', 'gimjang', 'Preparación del kimchi para el invierno'],
    ],
    tip: 'Si algo pica demasiado, puedes decir 너무 매워요 (neomu maewoyo, «pica demasiado»). Un poco de arroz calma el picante mejor que el agua.',
    quiz: [
      ['¿Qué es el 김장?', 'Preparar en grupo el kimchi del invierno', ['Una fiesta del Año Nuevo', 'Un tipo de sopa picante', 'La nevera especial para el kimchi'], 'Es una tradición comunitaria reconocida por la UNESCO en 2013.'],
      ['¿De qué es el 깍두기?', 'De rábano cortado en dados', ['De col china', 'De pepino', 'De cebolleta'], '깍두기 es rábano; el de col china es 배추김치.'],
    ],
  },
  {
    id: 'nunchi', cat: 'Sociedad', icon: '💞', title: 'Jeong, nunchi y «nosotros»',
    text: [
      '정 (jeong) es el afecto y la lealtad que nacen con el tiempo entre personas que comparten cosas: vecinos, compañeros, el dueño del restaurante de siempre. Se nota en gestos como traerte algo que no pediste, que se presenta como 서비스 («servicio», una invitación de la casa).',
      '눈치 (nunchi) es la habilidad de «leer el ambiente»: notar cómo se sienten los demás sin que lo digan y actuar en consecuencia. De alguien que no la tiene se dice 눈치가 없다.',
      '우리 (uri, «nosotros») se usa donde en español diríamos «mi»: 우리 엄마 (mi madre), 우리 회사 (mi empresa). Refleja una identidad muy ligada al grupo.',
    ],
    words: [
      ['정', 'jeong', 'Cariño y lealtad que crea el trato'],
      ['눈치', 'nunchi', 'Saber leer el ambiente', '눈치가 빠르다: «capta las cosas al vuelo».'],
      ['서비스', 'seobiseu', 'Invitación de la casa', 'Del inglés service, pero significa «gratis, cortesía del local».'],
      ['우리', 'uri', 'Nosotros; también «mi» (familia, país…)'],
    ],
    tip: 'Si el dueño te trae un plato y dice 서비스예요, es gratis: un buen momento para un 감사합니다 y para volver otro día.',
    quiz: [
      ['¿Qué significa normalmente 우리 엄마?', 'Mi madre', ['Nuestra abuela', 'La madre de todos', 'Mi madrastra'], '우리 se usa con familia, casa, país o empresa aunque hable una sola persona.'],
      ['¿Qué es tener 눈치?', 'Captar lo que sienten los demás sin que lo digan', ['Ser muy puntual', 'Tener buena memoria', 'Hablar en voz alta'], 'Es una habilidad social muy valorada; 눈치가 없다 es una crítica.'],
    ],
  },
  {
    id: 'nombres', cat: 'Sociedad', icon: '🪪', title: 'Nombres y apellidos',
    text: [
      'En coreano el apellido va primero: en 김민준, 김 es el apellido y 민준 el nombre. Casi la mitad de la población se apellida 김 (Kim), 이 (Lee) o 박 (Park).',
      'Las mujeres no cambian de apellido al casarse, y los hijos suelen llevar el del padre.',
      'Para dirigirte a alguien añade 씨 (ssi) al nombre completo o al nombre (민준 씨), no solo al apellido. En el trabajo se usa el cargo con 님: 김 부장님 («director Kim»). A un profesor o a un médico se le llama 선생님.',
    ],
    words: [
      ['성', 'seong', 'Apellido'],
      ['이름', 'ireum', 'Nombre'],
      ['씨', 'ssi', 'Sufijo cortés tras el nombre', 'Con alguien claramente mayor o superior, mejor el cargo con 님.'],
      ['선생님', 'seonsaengnim', 'Profesor/a; también trato de respeto'],
    ],
    tip: 'No escribas el nombre de una persona viva con tinta roja: tradicionalmente se usaba para los nombres de los difuntos.',
    quiz: [
      ['¿Cómo te diriges con cortesía a 박지수, una compañera de tu edad?', '지수 씨', ['박 씨', '지수야', '박 언니'], '씨 va con el nombre o el nombre completo. 박 씨 suena brusco y 지수야 es informal.'],
      ['¿Por qué se evita escribir un nombre en rojo?', 'Se asocia a los nombres de los difuntos', ['Da mala suerte en los exámenes', 'Es el color de la realeza', 'Solo lo usan los profesores'], 'Por eso, al firmar o escribir el nombre de alguien, usa tinta azul o negra.'],
    ],
  },
];
