// Cultura china: temas cortos para leer, con palabras clave y preguntas de comprensión.
// Tema:     { id, cat, icon, title, text: [párrafos], words, tip, quiz }
// Palabra:  [caracteres simplificados, pinyin (una sílaba por carácter), significado, nota de uso/registro?]
// Pregunta: [pregunta, respuesta correcta, [tres respuestas falsas], por qué]
export default [
  {
    id: 'chunjie', cat: 'Fiestas', icon: '🧧', title: 'El Año Nuevo chino',
    text: [
      'El 春节 (Chūnjié, «Fiesta de la Primavera») es el Año Nuevo del calendario lunar y cae entre el 21 de enero y el 20 de febrero. Es la fiesta más importante del año: en el 春运 (chūnyùn), el periodo de viajes de estas fechas, cientos de millones de personas vuelven a casa.',
      'En Nochevieja la familia se reúne para la cena de reunión (年夜饭, niányèfàn); en el norte se hacen 饺子 (jiǎozi), cuya forma recuerda a los antiguos lingotes. En las puertas se pegan pareados en papel rojo (春联) y el carácter 福 («fortuna»), a menudo al revés: «福 está al revés» (福倒了, fú dào le) suena igual que «la fortuna ha llegado» (福到了).',
      'Los mayores dan a los niños, y a menudo a los jóvenes solteros, 红包 (hóngbāo): sobres rojos con dinero. Hoy también se envían por el móvil.',
    ],
    words: [
      ['春节', 'chūn jié', 'Año Nuevo chino (Fiesta de la Primavera)'],
      ['新年快乐', 'xīn nián kuài lè', 'Feliz año nuevo', 'También se oye 恭喜发财 (gōngxǐ fācái), «que te hagas rico».'],
      ['红包', 'hóng bāo', 'Sobre rojo con dinero', 'Se da y se recibe con las dos manos.'],
      ['饺子', 'jiǎo zi', 'Empanadillas (jiaozi)'],
    ],
    tip: 'En un hongbao, evita cantidades con 4 y prefiere números pares o con 8 (88, 200…). Y no lo abras delante de quien te lo da.',
    quiz: [
      ['¿Por qué se pega el carácter 福 al revés?', '«Al revés» (倒 dào) suena como «llegar» (到 dào)', ['Para espantar a los malos espíritus', 'Porque así se lee mejor desde la calle', 'Es un error que se volvió costumbre'], '福倒了 y 福到了 se pronuncian igual: «la fortuna ha llegado».'],
      ['¿Qué es un 红包?', 'Un sobre rojo con dinero', ['Un farolillo de papel', 'Un plato de la cena de Nochevieja', 'Un pareado para la puerta'], '红 es «rojo» y 包, «paquete, sobre».'],
    ],
  },
  {
    id: 'zhongqiu', cat: 'Fiestas', icon: '🥮', title: 'La Fiesta del Medio Otoño',
    text: [
      'El 中秋节 (Zhōngqiūjié) se celebra el día 15 del octavo mes lunar, en septiembre u octubre, con luna llena. La luna redonda simboliza la familia reunida (团圆, tuányuán), y la noche se dedica a cenar juntos y contemplarla.',
      'Se regalan y comen 月饼 (yuèbing), pasteles redondos rellenos de pasta de semillas de loto, de judía roja o con yema de huevo salada.',
      'La leyenda más conocida es la de 嫦娥 (Cháng’é), que tomó el elixir de la inmortalidad y voló a la luna, donde vive con un conejo de jade.',
    ],
    words: [
      ['中秋节', 'zhōng qiū jié', 'Fiesta del Medio Otoño'],
      ['月饼', 'yuè bing', 'Pastel de luna', 'La segunda sílaba va en tono neutro en el habla normal.'],
      ['月亮', 'yuè liang', 'La luna'],
      ['团圆', 'tuán yuán', 'Reunirse la familia'],
    ],
    tip: 'Cae el mismo día que el Chuseok coreano: las dos fiestas vienen de la misma tradición de la luna de la cosecha.',
    quiz: [
      ['¿Qué simboliza la luna llena en esta fiesta?', 'La familia reunida', ['La buena cosecha de arroz', 'El año nuevo', 'El amor a primera vista'], 'Redondo (圆) evoca 团圆, «reunirse».'],
      ['¿Quién vive en la luna según la leyenda?', 'Chang’e con un conejo de jade', ['Un dragón dorado', 'El rey mono', 'Una tejedora y un pastor'], 'La tejedora y el pastor son la leyenda de otra fiesta, el 七夕 (Qīxī).'],
    ],
  },
  {
    id: 'mesa', cat: 'Comida y mesa', icon: '🥢', title: 'En la mesa',
    text: [
      'Los platos se piden para compartir y se ponen en el centro, a menudo en una mesa redonda con plataforma giratoria. Cada uno se sirve un poco en su cuenco con los palillos (筷子, kuàizi).',
      'Quien invita (请客, qǐngkè) pide los platos y suele pedir de más: dejar todo vacío puede dar a entender que faltó comida. Al pagar, es normal «pelearse» por la cuenta (抢着买单).',
      'Para brindar se dice 干杯 (gānbēi, «vaso seco»). Con alguien mayor o importante, choca tu vaso un poco más bajo que el suyo.',
    ],
    words: [
      ['筷子', 'kuài zi', 'Palillos'],
      ['请客', 'qǐng kè', 'Invitar (pagar por otros)', '我请客 = «invito yo».'],
      ['干杯', 'gān bēi', '¡Salud!', 'Literalmente «vaso seco»: a veces se espera beberlo de un trago.'],
      ['买单', 'mǎi dān', 'Pagar la cuenta', '服务员，买单！ («¡Camarero, la cuenta!»).'],
    ],
    tip: 'No claves los palillos de pie en el arroz (recuerda al incienso de los funerales) ni golpees el cuenco con ellos.',
    quiz: [
      ['¿Qué dices para brindar?', '干杯', ['买单', '请客', '慢走'], '干杯 significa literalmente «vaso seco».'],
      ['¿Por qué el anfitrión suele pedir más comida de la necesaria?', 'Un plato vacío puede sugerir que faltó comida', ['Porque lo que sobra se tira a propósito', 'Para comer al día siguiente', 'Porque los platos son muy pequeños'], 'La abundancia muestra hospitalidad y da «cara» (面子) al anfitrión.'],
    ],
  },
  {
    id: 'numeros', cat: 'Lengua y sociedad', icon: '🔢', title: 'Números y regalos con doble sentido',
    text: [
      'Muchas supersticiones vienen de palabras que suenan parecido. El 8 (八, bā) recuerda a 发 (fā), de 发财, «hacerse rico». Los Juegos Olímpicos de Pekín se inauguraron el 8 de agosto de 2008 a las 8 y 8 de la tarde.',
      'El 4 (四, sì) suena parecido a 死 (sǐ, «morir»): algunos edificios no tienen cuarta planta, y los teléfonos y matrículas con 4 son menos deseados. El 6 (六, liù) evoca que todo fluya: 六六大顺, «que todo te vaya bien».',
      'También hay regalos tabú: «regalar un reloj» (送钟, sòng zhōng) suena como 送终 (sòngzhōng), «acompañar a alguien al morir», y partir una pera para compartirla (分梨, fēn lí) suena como 分离, «separarse».',
    ],
    words: [
      ['八', 'bā', 'Ocho', 'Número de la suerte.'],
      ['四', 'sì', 'Cuatro', 'Se evita en regalos y en pisos.'],
      ['发财', 'fā cái', 'Hacerse rico'],
      ['送钟', 'sòng zhōng', 'Regalar un reloj (tabú)'],
    ],
    tip: 'Para regalar, el té, la fruta o los dulces son apuestas seguras. Evita relojes de pared, paraguas (伞 sǎn suena como 散 sàn, «separarse») y lotes de cuatro.',
    quiz: [
      ['¿Por qué el 8 es un número de la suerte?', 'Suena parecido a 发, «prosperar»', ['Tiene forma de puerta abierta', 'Es el número del emperador', 'Porque se escribe con dos trazos'], '八 bā y 发 fā riman; de ahí la fecha 8/8/2008 de los Juegos de Pekín.'],
      ['¿Qué regalo es mejor evitar?', 'Un reloj de pared', ['Una caja de té', 'Una cesta de fruta', 'Unos dulces'], '送钟 suena como 送终, «acompañar a alguien en su muerte».'],
    ],
  },
  {
    id: 'escritura', cat: 'Historia y lengua', icon: '📜', title: 'Simplificados, tradicionales y dialectos',
    text: [
      'La República Popular China simplificó cientos de caracteres en los años 50 y 60 para facilitar la alfabetización: 學 pasó a 学, 馬 a 马 y 龍 a 龙. Los simplificados se usan en la China continental y en Singapur.',
      'Taiwán, Hong Kong y Macao siguen con los tradicionales. En Taiwán, además, la pronunciación se aprende con 注音 (zhùyīn o «bopomofo», ㄅㄆㄇㄈ) en lugar del pinyin, que la China continental adoptó en 1958.',
      'La lengua estándar es el 普通话 (pǔtōnghuà, «habla común»), basado en la pronunciación de Pekín. Pero en China hay muchas variedades que no se entienden entre sí, como el cantonés (粤语) o el shanghainés: la escritura común hace de puente.',
    ],
    words: [
      ['汉字', 'hàn zì', 'Caracteres chinos'],
      ['简体字', 'jiǎn tǐ zì', 'Caracteres simplificados'],
      ['繁体字', 'fán tǐ zì', 'Caracteres tradicionales'],
      ['普通话', 'pǔ tōng huà', 'Chino mandarín estándar', 'En Taiwán se dice 国语 (guóyǔ).'],
    ],
    tip: 'Si ves 學 en un cartel de Taipéi y 学 en uno de Pekín, es la misma palabra: xué, «estudiar». La app usa simplificados y pinyin.',
    quiz: [
      ['¿Dónde se usan los caracteres tradicionales?', 'En Taiwán, Hong Kong y Macao', ['En Pekín y Shanghái', 'En Singapur', 'Solo en los templos'], 'La China continental y Singapur usan los simplificados.'],
      ['¿Qué es el 普通话?', 'El chino estándar, basado en la pronunciación de Pekín', ['El dialecto de Hong Kong', 'La escritura antigua', 'Un sistema para escribir la pronunciación'], 'El cantonés (粤语) es otra variedad; el sistema de pronunciación es el pinyin.'],
    ],
  },
  {
    id: 'te', cat: 'Comida y mesa', icon: '🍵', title: 'La cultura del té',
    text: [
      'China es la cuna del té (茶, chá). Se habla de seis grandes tipos según cómo se procesa la hoja: verde, blanco, amarillo, oolong (乌龙), negro, que en chino se llama 红茶 («té rojo»), y oscuro, como el pu-erh (普洱).',
      'En Fujian y Guangdong se practica el 功夫茶 (gōngfu chá): muchas infusiones cortas en una tetera pequeña, servidas en tazas diminutas.',
      'En el sur también es muy popular el 早茶 (zǎochá): desayunar o almorzar con té y dim sum (点心, diǎnxin) entre amigos o en familia.',
    ],
    words: [
      ['茶', 'chá', 'Té'],
      ['绿茶', 'lǜ chá', 'Té verde'],
      ['红茶', 'hóng chá', 'Té negro', '¡Falso amigo! Literalmente «té rojo».'],
      ['点心', 'diǎn xin', 'Dim sum, aperitivos'],
    ],
    tip: 'Cuando te sirvan té, puedes dar las gracias golpeando suavemente la mesa con el índice y el corazón: es una costumbre del sur de China muy extendida.',
    quiz: [
      ['¿Cómo se llama en chino el té negro?', '红茶 («té rojo»)', ['黑茶 («té negro»)', '绿茶', '乌龙'], '黑茶 existe, pero es el té oscuro fermentado, como el pu-erh.'],
      ['¿Qué es el 早茶?', 'Desayunar o almorzar con té y dim sum', ['Una ceremonia de boda', 'Té servido solo de noche', 'Un té muy amargo'], '早 es «temprano»: es una costumbre sobre todo cantonesa.'],
    ],
  },
  {
    id: 'mianzi', cat: 'Sociedad', icon: '🤝', title: 'Cara y relaciones',
    text: [
      '面子 (miànzi, «cara») es la reputación y la dignidad ante los demás. «Dar cara» (给面子) es mostrar respeto en público; «perder la cara» (丢脸, diūliǎn) es quedar mal. Por eso se evitan las críticas directas en público, y un «no» suele llegar de forma indirecta: 我考虑一下 («me lo pensaré»).',
      '关系 (guānxi) es la red de relaciones personales basada en la confianza y los favores mutuos. Muchas cosas se resuelven a través de conocidos, y los banquetes y regalos ayudan a cuidar esa red.',
      'Al recibir un cumplido, lo educado es quitarle importancia: 哪里哪里 (nǎlǐ nǎlǐ, «¡qué va!») o 过奖了 (guòjiǎng le, «me halagas demasiado»).',
    ],
    words: [
      ['面子', 'miàn zi', 'Cara, prestigio'],
      ['关系', 'guān xi', 'Relaciones, contactos', '没关系 (méi guānxi) = «no pasa nada».'],
      ['丢脸', 'diū liǎn', 'Quedar mal, hacer el ridículo'],
      ['哪里哪里', 'nǎ lǐ nǎ lǐ', '¡Qué va! (ante un cumplido)', 'Algo anticuado pero muy conocido; hoy también se oye 没有没有.'],
    ],
    tip: 'Si tienes que corregir a alguien, hazlo en privado. Y al ofrecer algo, insiste: es normal rechazarlo una o dos veces por cortesía antes de aceptar.',
    quiz: [
      ['Te dicen que tu chino es muy bueno. ¿Qué respuesta es la más natural?', '哪里哪里', ['对，我知道', '谢谢，我很好', '没关系'], 'Quitarse mérito es lo educado; 没关系 significa «no pasa nada».'],
      ['¿Qué es 丢脸?', 'Perder la cara, quedar mal', ['Lavarse la cara', 'Hacer un regalo', 'Pedir la cuenta'], 'Lo contrario es 给面子, «dar cara».'],
    ],
  },
  {
    id: 'saludos', cat: 'Sociedad', icon: '👋', title: 'Saludos y tratamientos',
    text: [
      'Entre conocidos, en lugar de 你好 es muy común saludar comentando lo que haces: 吃了吗？ (chī le ma, «¿has comido?») o 去哪儿？ («¿adónde vas?»). No es curiosidad: es una forma cálida de saludar, y basta con contestar algo breve.',
      '您 (nín) es el «usted» de cortesía para mayores y situaciones formales. A los profesores se les llama 老师 (lǎoshī), y a taxistas, cocineros o técnicos, 师傅 (shīfu, «maestro»).',
      'Entre compañeros se usa 老 + apellido para alguien mayor (老王) y 小 + apellido para alguien más joven (小李). El apellido va siempre primero: en 王小明, 王 es el apellido.',
    ],
    words: [
      ['您', 'nín', 'Usted (cortés)', 'No tiene plural propio: 您们 es raro; se dice 各位 (gèwèi) a un grupo.'],
      ['老师', 'lǎo shī', 'Profesor/a'],
      ['师傅', 'shī fu', 'Maestro (trato a un trabajador)', 'Muy habitual con taxistas: 师傅，去机场！'],
      ['吃了吗', 'chī le ma', '¿Has comido? (saludo)'],
    ],
    tip: 'Llamar 师傅 a un taxista o un cocinero es respetuoso y natural. Con desconocidos mayores, 您好 queda siempre bien.',
    quiz: [
      ['¿Cómo llamas con respeto a un taxista?', '师傅', ['老师', '小王', '朋友'], '师傅 se usa con quien tiene un oficio; 老师 es para profesores.'],
      ['Un vecino te dice 吃了吗？ ¿Qué es?', 'Un saludo cotidiano', ['Una invitación formal a cenar', 'Una pregunta de un médico', 'Una crítica por llegar tarde'], 'Basta con responder 吃了 o 还没 y seguir la charla.'],
    ],
  },
];
