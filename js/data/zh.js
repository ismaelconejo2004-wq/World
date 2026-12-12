// Chino mandarín (simplificado + pinyin). Progresión basada en "Chino A1.1" (UOC, unidades 1-8)
// y en "Basic Chinese: A Grammar and Workbook" para la gramática.
// Palabra: [caracteres, pinyin, significado, dibujo?, lo-que-pronuncia-la-voz?]
// Frase:   ['trozo|trozo', 'traducción']
export default {
  id: 'zh',
  name: 'Chino',
  native: '中文',
  glyph: '中',
  voice: 'zh-CN',
  join: '',
  levels: [
    {
      title: 'Sonidos y escritura',
      units: [
        {
          title: 'Los cuatro tonos', icon: 'ā',
          note: {
            text: 'Cada sílaba tiene un tono, y cambiarlo cambia la palabra. 1.º alto y plano (mā); 2.º sube, como una pregunta (má); 3.º baja y vuelve a subir (mǎ); 4.º cae con fuerza, como una orden (mà). El tono neutro es corto y suave (ma). Ojo: si van dos terceros tonos seguidos, el primero se dice como segundo: nǐ hǎo suena «ní hǎo». Y 不 bù pasa a bú delante de un cuarto tono: bú shì.',
            ex: [['你好', 'nǐ hǎo', 'Hola (se dice ní hǎo)'], ['不是', 'bú shì', 'No ser (bù → bú)']],
          },
          items: [
            ['妈', 'mā', 'Madre (1.º tono: alto y plano)'], ['麻', 'má', 'Cáñamo (2.º tono: sube)'],
            ['马', 'mǎ', 'Caballo (3.º tono: baja y sube)', '🐴'], ['骂', 'mà', 'Regañar (4.º tono: cae fuerte)'],
            ['吗', 'ma', 'Partícula de pregunta (tono neutro)'], ['人', 'rén', 'Persona', '🧑'],
            ['大', 'dà', 'Grande'], ['小', 'xiǎo', 'Pequeño'],
          ],
        },
        {
          title: 'Sonidos difíciles del pinyin', icon: 'q',
          note: { text: 'El pinyin usa letras latinas, pero algunas no suenan como en español. Fíjate sobre todo en q, x, zh, ch, sh, r, c y ü.' },
          items: [
            ['七', 'qī', 'Siete (q ≈ "ch" sonriendo)'], ['谢', 'xiè', 'Agradecer (x ≈ "s" suave, sonriendo)'],
            ['中', 'zhōng', 'Centro (zh ≈ "ch" con la lengua atrás)'], ['茶', 'chá', 'Té (ch con aire, lengua atrás)', '🍵'],
            ['是', 'shì', 'Ser (sh ≈ "sh" inglesa)'], ['热', 'rè', 'Calor (r ≈ entre "r" y "y")', '🔥'],
            ['女', 'nǚ', 'Mujer (ü: di "i" con labios de "u")'], ['菜', 'cài', 'Plato, verdura (c ≈ "ts" con aire)', '🥬'],
            ['字', 'zì', 'Carácter escrito (z ≈ "ds")'],
          ],
        },
        {
          title: 'Radicales', icon: '亻',
          hint: 'Los radicales son piezas que se repiten en muchos caracteres y dan pistas sobre su significado.',
          note: {
            text: 'Muchos caracteres combinan un radical (significado) con otra pieza. 好 ("bueno") une 女 (mujer) y 子 (niño). 妈 ("mamá") une 女 con 马, que aporta el sonido "ma".',
            ex: [['好 = 女 + 子', 'hǎo', 'Bueno'], ['妈 = 女 + 马', 'mā', 'Mamá']],
          },
          items: [
            ['亻', 'rén', 'Persona (en 你, 他, 们)', '', '人'], ['口', 'kǒu', 'Boca (en 吃, 喝, 吗)', '👄'],
            ['女', 'nǚ', 'Mujer (en 好, 妈, 姐)'], ['子', 'zǐ', 'Niño (en 字, 学, 好)', '👶'],
            ['氵', 'shuǐ', 'Agua (en 河, 洗, 没)', '💧', '水'], ['木', 'mù', 'Árbol (en 林, 本, 桌)', '🌳'],
            ['日', 'rì', 'Sol, día (en 是, 明, 早)', '☀️'], ['忄', 'xīn', 'Corazón (en 忙, 怕, 快)', '❤️', '心'],
            ['讠', 'yán', 'Palabra (en 说, 谢, 请)', '💬', '言'], ['艹', 'cǎo', 'Hierba (en 茶, 菜, 苹)', '🌿', '草'],
          ],
        },
      ],
    },
    {
      title: 'Primeras conversaciones',
      dialog: {
        title: 'Nuevos amigos', intro: 'Wang Ming y Anna se conocen en la universidad. Fíjate en 叫, 是 y 呢.',
        people: { A: 'Wáng Míng', B: 'Ānnà' },
        lines: [
          ['A', '你好！', 'nǐ hǎo!', '¡Hola!', '你好'],
          ['B', '你好！你叫什么名字？', 'nǐ hǎo! nǐ jiào shénme míngzi?', '¡Hola! ¿Cómo te llamas?', '名字'],
          ['A', '我叫王明。你呢？', 'wǒ jiào Wáng Míng. nǐ ne?', 'Me llamo Wang Ming. ¿Y tú?', '叫'],
          ['B', '我叫安娜，我是西班牙人。', 'wǒ jiào Ānnà, wǒ shì Xībānyá rén.', 'Me llamo Anna, soy española.', '西班牙人'],
          ['A', '认识你很高兴！', 'rènshi nǐ hěn gāoxìng!', '¡Encantado de conocerte!', '高兴'],
          ['B', '我也很高兴。你喝什么？', 'wǒ yě hěn gāoxìng. nǐ hē shénme?', 'Yo también. ¿Qué bebes?', '也'],
          ['A', '我要咖啡。你呢？', 'wǒ yào kāfēi. nǐ ne?', 'Quiero café. ¿Y tú?', '咖啡'],
          ['B', '我喜欢喝茶。', 'wǒ xǐhuan hē chá.', 'A mí me gusta beber té.', '喜欢'],
        ],
      },
      units: [
        {
          title: 'Saludos', icon: '👋',
          note: {
            text: '你好 es una expresión fija ("hola"). En cambio, 你好吗？ es una pregunta de verdad: "¿estás bien?". Se responde con 我很好.',
            ex: [['你好吗？', 'nǐ hǎo ma?', '¿Estás bien?'], ['我很好，你呢？', 'wǒ hěn hǎo, nǐ ne?', 'Muy bien, ¿y tú?']],
          },
          items: [
            ['你好', 'nǐ hǎo', 'Hola'], ['你好吗？', 'nǐ hǎo ma?', '¿Estás bien?'], ['我很好', 'wǒ hěn hǎo', 'Estoy muy bien'],
            ['你呢？', 'nǐ ne?', '¿Y tú?'], ['谢谢', 'xièxie', 'Gracias'], ['不客气', 'bú kèqi', 'De nada'],
            ['对不起', 'duìbuqǐ', 'Lo siento'], ['没关系', 'méi guānxi', 'No pasa nada'], ['再见', 'zàijiàn', 'Adiós'],
            ['早上好', 'zǎoshang hǎo', 'Buenos días', '🌅'],
          ],
          s: [['我|也|很|好', 'Yo también estoy bien'], ['你|好|吗？', '¿Estás bien?'], ['谢谢，|再见', 'Gracias, adiós']],
        },
        {
          title: 'Yo, tú y el verbo ser', icon: '我',
          note: {
            text: 'El orden es sujeto + verbo + objeto, como en español. Para preguntar sí/no, añade 吗 al final. Para negar, pon 不 delante del verbo; ante un 4.º tono se pronuncia bú: 不是 bú shì.',
            ex: [['我是学生', 'wǒ shì xuésheng', 'Soy estudiante'], ['你是老师吗？', 'nǐ shì lǎoshī ma?', '¿Eres profesor?']],
          },
          items: [
            ['我', 'wǒ', 'Yo'], ['你', 'nǐ', 'Tú'], ['他', 'tā', 'Él'], ['她', 'tā', 'Ella'], ['我们', 'wǒmen', 'Nosotros/as'],
            ['是', 'shì', 'Ser'], ['也', 'yě', 'También'], ['不', 'bù', 'No (delante del verbo)'],
            ['学生', 'xuésheng', 'Estudiante', '🎒'], ['老师', 'lǎoshī', 'Profesor/a', '🧑‍🏫'],
          ],
          s: [['我|是|学生', 'Soy estudiante'], ['你|也|是|学生|吗？', '¿Tú también eres estudiante?'], ['我|不|是|老师', 'No soy profesor/a'], ['她|是|老师', 'Ella es profesora']],
        },
        {
          title: 'Países y nacionalidades', icon: '🌍',
          note: {
            text: 'Para la nacionalidad basta con añadir 人 (persona) al país: 中国 China → 中国人 chino/a. 呢 al final pregunta "¿y…?" sin repetir la frase.',
            ex: [['你是哪国人？', 'nǐ shì nǎ guó rén?', '¿De qué país eres?']],
          },
          items: [
            ['中国', 'Zhōngguó', 'China'], ['中国人', 'Zhōngguórén', 'Chino/a'], ['西班牙', 'Xībānyá', 'España'],
            ['西班牙人', 'Xībānyárén', 'Español/a'], ['日本人', 'Rìběnrén', 'Japonés/a'], ['法国人', 'Fǎguórén', 'Francés/a'],
            ['美国人', 'Měiguórén', 'Estadounidense'], ['英国人', 'Yīngguórén', 'Inglés/a'], ['哪国人', 'nǎ guó rén', '¿De qué país?'],
            ['呢', 'ne', '¿Y…? (partícula)'],
          ],
          s: [['你|是|哪国人？', '¿De qué país eres?'], ['我|是|西班牙人', 'Soy español/a'], ['他|是|中国人，|你|呢？', 'Él es chino, ¿y tú?']],
        },
        {
          title: 'Presentarse', icon: '🤝',
          note: {
            text: '姓 es para el apellido y 叫 para el nombre. En chino el apellido va primero: 林可心 = Lin (apellido) + Kexin (nombre). Para preguntar el apellido con respeto: 您贵姓？',
            ex: [['我姓林，叫可心', 'wǒ xìng Lín, jiào Kěxīn', 'Me apellido Lin y me llamo Kexin'], ['认识你很高兴', 'rènshi nǐ hěn gāoxìng', 'Encantado de conocerte']],
          },
          items: [
            ['姓', 'xìng', 'Apellidarse; apellido'], ['叫', 'jiào', 'Llamarse'], ['名字', 'míngzi', 'Nombre'], ['什么', 'shénme', 'Qué'],
            ['您', 'nín', 'Usted'], ['您贵姓？', 'nín guì xìng?', '¿Cuál es su apellido?'], ['认识', 'rènshi', 'Conocer (a alguien)'],
            ['高兴', 'gāoxìng', 'Contento/a', '😊'], ['请问', 'qǐngwèn', 'Disculpe (para preguntar)'], ['朋友', 'péngyou', 'Amigo/a', '🤝'],
            ['的', 'de', 'Partícula posesiva (我的 = mío)'], ['欢迎', 'huānyíng', '¡Bienvenido/a!'],
          ],
          s: [['你|叫|什么|名字？', '¿Cómo te llamas?'], ['我|姓|林', 'Me apellido Lin'], ['认识|你|很|高兴', 'Encantado de conocerte'], ['他|是|我|的|朋友', 'Él es mi amigo']],
        },
        {
          title: 'Bebidas: querer y dar', icon: '☕',
          note: {
            text: '吧 al final suaviza o propone algo: 我们喝茶吧 = "tomemos té, ¿vale?". 都 ("todos") va siempre antes del verbo.',
            ex: [['我们都喝茶吧', 'wǒmen dōu hē chá ba', 'Tomemos todos té']],
          },
          items: [
            ['要', 'yào', 'Querer'], ['喝', 'hē', 'Beber'], ['咖啡', 'kāfēi', 'Café', '☕'], ['茶', 'chá', 'Té', '🍵'],
            ['水', 'shuǐ', 'Agua', '💧'], ['啤酒', 'píjiǔ', 'Cerveza', '🍺'], ['给', 'gěi', 'Dar'], ['吧', 'ba', 'Partícula de propuesta (¿vale?)'],
            ['都', 'dōu', 'Todos'], ['好', 'hǎo', 'Bien / vale', '👍'],
          ],
          s: [['我|要|喝|茶', 'Quiero beber té'], ['你|要|咖啡|吗？', '¿Quieres café?'], ['我们|都|喝|茶|吧', 'Tomemos todos té'], ['给|我|水|吧', 'Dame agua']],
        },
        {
          title: 'Describir con 很', icon: '🐼',
          note: {
            text: 'Con adjetivos no se usa 是: se dice 我很忙 ("estoy ocupado"). 很 muchas veces solo une, sin significar "muy". Pregunta: 你忙吗？ Negación: 我不忙.',
            ex: [['我很忙', 'wǒ hěn máng', 'Estoy ocupado/a'], ['他不高', 'tā bù gāo', 'Él no es alto']],
          },
          items: [
            ['很', 'hěn', 'Muy (o simple enlace)'], ['忙', 'máng', 'Ocupado/a'], ['高', 'gāo', 'Alto/a'], ['贵', 'guì', 'Caro/a', '💸'],
            ['好吃', 'hǎochī', 'Rico, sabroso', '😋'], ['可爱', 'kě’ài', 'Adorable', '🐼'], ['这个', 'zhège', 'Esto / este'],
            ['那个', 'nàge', 'Eso / aquel'], ['大', 'dà', 'Grande'], ['小', 'xiǎo', 'Pequeño'],
          ],
          s: [['我|很|忙', 'Estoy ocupado/a'], ['这个|很|贵', 'Esto es caro'], ['他|不|高', 'Él no es alto'], ['那个|很|可爱', 'Eso es adorable']],
        },
        {
          title: 'Gustos', icon: '🏮',
          note: { text: '喜欢 ("gustar") funciona como en inglés: quien siente el gusto es el sujeto. 我喜欢茶 = "me gusta el té". Se puede poner un verbo detrás: 我喜欢喝茶.' },
          items: [
            ['喜欢', 'xǐhuan', 'Gustar', '❤️'], ['文化', 'wénhuà', 'Cultura', '🏮'], ['中文', 'Zhōngwén', 'Idioma chino'],
            ['学习', 'xuéxí', 'Estudiar', '✏️'], ['所以', 'suǒyǐ', 'Por eso'], ['常常', 'chángcháng', 'A menudo'],
            ['一起', 'yìqǐ', 'Juntos/as'], ['大家', 'dàjiā', 'Todo el mundo'], ['和', 'hé', 'Y / con'], ['看', 'kàn', 'Mirar, ver, leer', '👀'],
          ],
          s: [['我|喜欢|中国|文化', 'Me gusta la cultura china'], ['我们|常常|一起|喝茶', 'A menudo tomamos té juntos'], ['所以|我|学习|中文', 'Por eso estudio chino'], ['你|喜欢|喝|咖啡|吗？', '¿Te gusta el café?']],
        },
      ],
    },
    {
      title: 'La vida diaria',
      dialog: {
        title: 'Una cena de cumpleaños', intro: 'Li Hua invita a Anna a cenar. Repasa la familia, las fechas y las horas.',
        people: { A: 'Lǐ Huá', B: 'Ānnà' },
        lines: [
          ['A', '安娜，你明天晚上有空吗？', 'Ānnà, nǐ míngtiān wǎnshang yǒu kòng ma?', 'Anna, ¿tienes tiempo mañana por la noche?', '有空'],
          ['B', '有空。为什么？', 'yǒu kòng. wèishénme?', 'Sí. ¿Por qué?', '为什么'],
          ['A', '明天是我的生日。我们一起吃晚饭吧！', 'míngtiān shì wǒ de shēngrì. wǒmen yìqǐ chī wǎnfàn ba!', 'Mañana es mi cumpleaños. ¡Cenemos juntos!', '生日'],
          ['B', '好！生日快乐！我们去哪儿？', 'hǎo! shēngrì kuàilè! wǒmen qù nǎr?', '¡Vale! ¡Feliz cumpleaños! ¿A dónde vamos?', '去'],
          ['A', '去我家。我妈妈做饺子。', 'qù wǒ jiā. wǒ māma zuò jiǎozi.', 'A mi casa. Mi madre hace empanadillas.', '饺子'],
          ['B', '太好了！你家有几个人？', 'tài hǎo le! nǐ jiā yǒu jǐ ge rén?', '¡Genial! ¿Cuántas personas sois en tu familia?', '几'],
          ['A', '四个人：爸爸、妈妈、妹妹和我。', 'sì ge rén: bàba, māma, mèimei hé wǒ.', 'Cuatro: papá, mamá, mi hermana pequeña y yo.', '妹妹'],
          ['B', '好，明天晚上七点见！', 'hǎo, míngtiān wǎnshang qī diǎn jiàn!', 'Vale, ¡nos vemos mañana a las siete de la tarde!', '点'],
        ],
      },
      units: [
        {
          title: 'Números', icon: '3',
          note: {
            text: 'Los números se construyen como piezas: 11 = 十一 (diez-uno), 20 = 二十 (dos-diez), 35 = 三十五. Para "dos cosas" se usa 两, no 二: 两个人.',
            ex: [['我二十岁', 'wǒ èrshí suì', 'Tengo 20 años']],
          },
          items: [
            ['零', 'líng', '0'], ['一', 'yī', '1'], ['二', 'èr', '2'], ['三', 'sān', '3'], ['四', 'sì', '4'], ['五', 'wǔ', '5'],
            ['六', 'liù', '6'], ['七', 'qī', '7'], ['八', 'bā', '8'], ['九', 'jiǔ', '9'], ['十', 'shí', '10'], ['百', 'bǎi', '100'],
            ['两', 'liǎng', 'Dos (con clasificador)'], ['岁', 'suì', 'Años (de edad)'],
          ],
          s: [['我|二十|岁', 'Tengo 20 años'], ['两|个|人', 'Dos personas']],
        },
        {
          title: 'La familia', icon: '👪',
          note: {
            text: 'Entre un número y un sustantivo va un clasificador: 一个哥哥, "un hermano mayor". 个 es el más común. La negación de 有 ("tener") es 没有, nunca 不有.',
            ex: [['你家有几个人？', 'nǐ jiā yǒu jǐ ge rén?', '¿Cuántos sois en tu familia?']],
          },
          items: [
            ['家', 'jiā', 'Familia / casa', '🏠'], ['爸爸', 'bàba', 'Papá'], ['妈妈', 'māma', 'Mamá'], ['哥哥', 'gēge', 'Hermano mayor'],
            ['姐姐', 'jiějie', 'Hermana mayor'], ['弟弟', 'dìdi', 'Hermano menor'], ['妹妹', 'mèimei', 'Hermana menor'],
            ['女儿', 'nǚ’ér', 'Hija'], ['儿子', 'érzi', 'Hijo'], ['有', 'yǒu', 'Tener, haber'], ['没有', 'méiyǒu', 'No tener'],
            ['几', 'jǐ', '¿Cuántos? (pocos)'], ['个', 'gè', 'Clasificador general'],
          ],
          s: [['你|家|有|几|个|人？', '¿Cuántos sois en tu familia?'], ['我|有|一|个|哥哥', 'Tengo un hermano mayor'], ['我|没有|妹妹', 'No tengo hermana menor'], ['我|家|有|四|个|人', 'En mi familia somos cuatro']],
        },
        {
          title: 'Trabajos', icon: '💼',
          note: { text: '在 + lugar va delante del verbo: 我在公司工作 = "trabajo en una empresa". Para preguntar la profesión: 你做什么工作？' },
          items: [
            ['工作', 'gōngzuò', 'Trabajo; trabajar', '💼'], ['做', 'zuò', 'Hacer'], ['医生', 'yīshēng', 'Médico/a', '🩺'],
            ['记者', 'jìzhě', 'Periodista', '📰'], ['大学生', 'dàxuésheng', 'Universitario/a', '🎓'], ['大学', 'dàxué', 'Universidad'],
            ['学校', 'xuéxiào', 'Escuela', '🏫'], ['公司', 'gōngsī', 'Empresa', '🏢'], ['在', 'zài', 'En (lugar)'],
          ],
          s: [['你|妈妈|做|什么|工作？', '¿En qué trabaja tu madre?'], ['我|妈妈|是|医生', 'Mi madre es médica'], ['我|在|公司|工作', 'Trabajo en una empresa']],
        },
        {
          title: 'En la cafetería', icon: '🧋',
          note: {
            text: 'Las bebidas se cuentan con clasificadores: 一杯茶 (una taza de té), 一瓶水 (una botella de agua). 一 cambia de tono: yì delante de 1.º, 2.º y 3.º tono (一杯 yì bēi) y yí delante del 4.º (一个 yí ge).',
          },
          items: [
            ['咖啡馆', 'kāfēiguǎn', 'Cafetería', '☕'], ['哪儿', 'nǎr', '¿Dónde?'], ['这儿', 'zhèr', 'Aquí'], ['那儿', 'nàr', 'Allí'],
            ['在', 'zài', 'Estar (en un lugar)'], ['杯', 'bēi', 'Taza, vaso (clasificador)', '🥛'], ['瓶', 'píng', 'Botella (clasificador)', '🍾'],
            ['楼上', 'lóushàng', 'El piso de arriba'], ['来晚了', 'lái wǎn le', 'Llegar tarde'], ['请', 'qǐng', 'Por favor'],
          ],
          s: [['你|在|哪儿？', '¿Dónde estás?'], ['我|在|咖啡馆', 'Estoy en la cafetería'], ['请|给|我|一|杯|水', 'Un vaso de agua, por favor'], ['对不起，|我|来晚了', 'Perdón, llego tarde']],
        },
        {
          title: 'Días y fechas', icon: '📅',
          note: {
            text: 'Días: 星期 + número (星期一 lunes … 星期六 sábado), pero el domingo es 星期天. Meses: número + 月 (一月 enero). Fecha: mes + día + 号: 五月三号 = 3 de mayo.',
            ex: [['今天星期几？', 'jīntiān xīngqī jǐ?', '¿Qué día es hoy?']],
          },
          items: [
            ['今天', 'jīntiān', 'Hoy'], ['明天', 'míngtiān', 'Mañana'], ['昨天', 'zuótiān', 'Ayer'], ['星期一', 'xīngqīyī', 'Lunes'],
            ['星期五', 'xīngqīwǔ', 'Viernes'], ['星期天', 'xīngqītiān', 'Domingo'], ['星期几', 'xīngqī jǐ', '¿Qué día de la semana?'],
            ['月', 'yuè', 'Mes; luna', '🌙'], ['号', 'hào', 'Día (de una fecha)'], ['生日', 'shēngrì', 'Cumpleaños', '🎂'],
            ['晚上', 'wǎnshang', 'Noche', '🌃'], ['有空', 'yǒukòng', 'Tener tiempo libre'],
          ],
          s: [['今天|星期几？', '¿Qué día es hoy?'], ['明天|是|我|的|生日', 'Mañana es mi cumpleaños'], ['你|晚上|有空|吗？', '¿Tienes tiempo libre esta noche?']],
        },
        {
          title: 'Comer e invitar', icon: '🥟',
          note: { text: '请 también significa "invitar": 我请你吃晚饭 = "te invito a cenar". Para "¿por qué?" se usa 为什么 y para responder, 因为 ("porque").' },
          items: [
            ['吃', 'chī', 'Comer', '🍴'], ['晚饭', 'wǎnfàn', 'Cena'], ['菜', 'cài', 'Plato, comida'], ['米饭', 'mǐfàn', 'Arroz', '🍚'],
            ['饺子', 'jiǎozi', 'Empanadillas (jiaozi)', '🥟'], ['面条', 'miàntiáo', 'Fideos', '🍜'], ['苹果', 'píngguǒ', 'Manzana', '🍎'],
            ['鸡蛋', 'jīdàn', 'Huevo', '🥚'], ['为什么', 'wèishénme', '¿Por qué?'], ['因为', 'yīnwèi', 'Porque'],
          ],
          s: [['我|请|你|吃|晚饭', 'Te invito a cenar'], ['你|为什么|不|吃？', '¿Por qué no comes?'], ['因为|我|很|忙', 'Porque estoy ocupado/a'], ['我|喜欢|吃|饺子', 'Me gusta comer jiaozi']],
        },
        {
          title: 'Escuela y horas', icon: '🕑',
          note: {
            text: 'Orden fijo en chino: sujeto + cuándo + dónde + acción. 我两点在学校等你 = "te espero (a las dos) (en la escuela)". 点 indica la hora en punto.',
            ex: [['我两点在学校等你', 'wǒ liǎng diǎn zài xuéxiào děng nǐ', 'Te espero en la escuela a las dos']],
          },
          items: [
            ['去', 'qù', 'Ir'], ['图书馆', 'túshūguǎn', 'Biblioteca', '📚'], ['等', 'děng', 'Esperar'], ['点', 'diǎn', 'Hora (en punto)'],
            ['两点', 'liǎng diǎn', 'Las dos', '🕑'], ['中午', 'zhōngwǔ', 'Mediodía'], ['考试', 'kǎoshì', 'Examen', '📝'],
            ['知道', 'zhīdào', 'Saber'], ['说', 'shuō', 'Hablar, decir', '🗣️'], ['上课', 'shàngkè', 'Ir a clase'], ['有意思', 'yǒu yìsi', 'Interesante'],
          ],
          s: [['我|两点|在|学校|等|你', 'Te espero en la escuela a las dos'], ['明天|有|考试', 'Mañana hay examen'], ['中文|很|有意思', 'El chino es interesante'], ['你|去|图书馆|吗？', '¿Vas a la biblioteca?']],
        },
        {
          title: 'Frases útiles', icon: '💬',
          items: [
            ['多少钱？', 'duōshao qián?', '¿Cuánto cuesta?', '💰'], ['洗手间在哪儿？', 'xǐshǒujiān zài nǎr?', '¿Dónde está el baño?', '🚻'],
            ['我不知道', 'wǒ bù zhīdào', 'No lo sé'], ['我听不懂', 'wǒ tīng bu dǒng', 'No entiendo (lo que oigo)'],
            ['我爱你', 'wǒ ài nǐ', 'Te quiero', '❤️'], ['生日快乐', 'shēngrì kuàilè', '¡Feliz cumpleaños!', '🎉'],
            ['请慢一点说', 'qǐng màn yìdiǎn shuō', 'Habla más despacio, por favor'], ['加油', 'jiāyóu', '¡Ánimo!', '💪'],
          ],
          s: [['请|慢|一点|说', 'Habla más despacio, por favor'], ['我|听|不|懂', 'No entiendo']],
        },
      ],
    },
    {
      title: 'Moverse y comprar',
      dialog: {
        title: 'En la tienda', intro: 'Anna va de compras. Repasa el dinero, 太…了, 会 y el pasado con 了.',
        people: { A: 'Ānnà', B: 'Dependiente' },
        lines: [
          ['A', '你好！这件衣服多少钱？', 'nǐ hǎo! zhè jiàn yīfu duōshao qián?', '¡Hola! ¿Cuánto cuesta esta prenda?', '件'],
          ['B', '一百二十块。', 'yìbǎi èrshí kuài.', 'Ciento veinte yuanes.', '块'],
          ['A', '太贵了！有便宜的吗？', 'tài guì le! yǒu piányi de ma?', '¡Es demasiado cara! ¿Tiene alguna más barata?', '便宜'],
          ['B', '有，这件八十块。', 'yǒu, zhè jiàn bāshí kuài.', 'Sí, esta cuesta ochenta.', ''],
          ['A', '好，我买这件。', 'hǎo, wǒ mǎi zhè jiàn.', 'Vale, me llevo esta.', '买'],
          ['B', '你会说中文！你是哪国人？', 'nǐ huì shuō Zhōngwén! nǐ shì nǎ guó rén?', '¡Sabe hablar chino! ¿De dónde es?', '会'],
          ['A', '我是西班牙人。我学了两年中文。', 'wǒ shì Xībānyá rén. wǒ xué le liǎng nián Zhōngwén.', 'Soy española. He estudiado chino dos años.', '学了'],
          ['B', '太好了！欢迎你再来！', 'tài hǎo le! huānyíng nǐ zài lái!', '¡Genial! ¡Vuelva cuando quiera!', '再'],
        ],
      },
      units: [
        {
          title: 'Ir y venir: transporte', icon: '🚇',
          note: {
            text: 'Para decir cómo vas, el medio va antes del verbo con 坐 (ir sentado en un vehículo) o 开 (conducir): 我坐地铁去学校 = voy a la escuela en metro. Para distancias: A 离 B 很远 / 很近.',
            ex: [['我坐地铁去学校', 'wǒ zuò dìtiě qù xuéxiào', 'Voy a la escuela en metro'], ['我家离这儿很近', 'wǒ jiā lí zhèr hěn jìn', 'Mi casa está muy cerca de aquí']],
          },
          items: [
            ['坐', 'zuò', 'Ir en (vehículo) / sentarse'], ['地铁', 'dìtiě', 'Metro', '🚇'], ['公共汽车', 'gōnggòng qìchē', 'Autobús', '🚌'],
            ['出租车', 'chūzūchē', 'Taxi', '🚕'], ['飞机', 'fēijī', 'Avión', '✈️'], ['火车', 'huǒchē', 'Tren', '🚆'], ['走路', 'zǒulù', 'Ir andando', '🚶'],
            ['开车', 'kāichē', 'Conducir', '🚗'], ['远', 'yuǎn', 'Lejos'], ['近', 'jìn', 'Cerca'],
          ],
          s: [['我|坐|地铁|去','Voy en metro'], ['你|坐|飞机|去|吗?', '¿Vas en avión?'], ['我|家|很|近', 'Mi casa está muy cerca']],
        },
        {
          title: 'Ir de compras', icon: '🛍️',
          note: {
            text: 'Al hablar, el dinero se cuenta en 块 (yuan) y 毛 (diez céntimos): 八块五 = 8,50. La ropa se cuenta con el clasificador 件. 太…了 = demasiado: 太贵了！',
            ex: [['这件衣服太贵了', 'zhè jiàn yīfu tài guì le', 'Esta prenda es demasiado cara'], ['八块五', 'bā kuài wǔ', '8,50 yuanes']],
          },
          items: [
            ['买', 'mǎi', 'Comprar'], ['卖', 'mài', 'Vender'], ['块', 'kuài', 'Yuan (hablado)', '💴'], ['毛', 'máo', 'Diez céntimos (hablado)'],
            ['钱', 'qián', 'Dinero', '💰'], ['便宜', 'piányi', 'Barato'], ['太贵了', 'tài guì le', '¡Demasiado caro!'], ['衣服', 'yīfu', 'Ropa', '👕'],
            ['件', 'jiàn', 'Clasificador de ropa y asuntos'], ['商店', 'shāngdiàn', 'Tienda', '🏪'],
          ],
          s: [['我|想|买|衣服', 'Quiero comprar ropa'], ['这|件|太贵了', 'Esta es demasiado cara'], ['有|便宜|的|吗?', '¿Hay alguna más barata?']],
        },
        {
          title: 'El pasado con 了', icon: '✅',
          note: {
            text: '了 detrás del verbo indica que la acción se completó: 我买了一件衣服. Para negar el pasado se usa 没 (y desaparece 了): 我没去. 过 indica una experiencia: 我去过中国 = he estado en China.',
            ex: [['我吃了饭', 'wǒ chī le fàn', 'He comido'], ['我没去', 'wǒ méi qù', 'No fui'], ['我去过中国', 'wǒ qù guo Zhōngguó', 'He estado en China']],
          },
          items: [
            ['了', 'le', 'Partícula de acción completada'], ['没', 'méi', 'No (en pasado)'], ['过', 'guo', 'Haber tenido la experiencia'],
            ['已经', 'yǐjīng', 'Ya'], ['还没', 'hái méi', 'Todavía no'], ['刚才', 'gāngcái', 'Hace un momento'], ['看见', 'kànjiàn', 'Ver (llegar a ver)', '👀'],
            ['回家', 'huí jiā', 'Volver a casa', '🏠'], ['睡觉', 'shuìjiào', 'Dormir', '😴'], ['起床', 'qǐchuáng', 'Levantarse', '⏰'],
          ],
          s: [['我|已经|回家|了', 'Ya he vuelto a casa'], ['他|还没|起床', 'Él todavía no se ha levantado'], ['你|去|过|中国|吗?', '¿Has estado en China?']],
        },
        {
          title: 'Poder y querer', icon: '🎯',
          note: {
            text: '会 = saber hacer algo aprendido (我会游泳). 能 = poder, tener la capacidad o las condiciones (今天我不能去). 可以 = tener permiso (我可以进来吗？). 想 = querer, tener ganas.',
            ex: [['我会说一点儿中文', 'wǒ huì shuō yìdiǎnr Zhōngwén', 'Sé hablar un poco de chino'], ['我可以进来吗？', 'wǒ kěyǐ jìnlái ma?', '¿Puedo entrar?']],
          },
          items: [
            ['会', 'huì', 'Saber (hacer algo)'], ['能', 'néng', 'Poder (capacidad)'], ['想', 'xiǎng', 'Querer / tener ganas'], ['可以', 'kěyǐ', 'Poder (permiso)'],
            ['游泳', 'yóuyǒng', 'Nadar', '🏊'], ['做饭', 'zuò fàn', 'Cocinar', '🍳'], ['唱歌', 'chàng gē', 'Cantar', '🎤'], ['跳舞', 'tiàowǔ', 'Bailar', '💃'],
            ['汉字', 'Hànzì', 'Caracteres chinos'], ['写', 'xiě', 'Escribir', '✍️'],
          ],
          s: [['我|会|游泳', 'Sé nadar'], ['你|会|写|汉字|吗?', '¿Sabes escribir caracteres?'], ['我|想|去|中国', 'Quiero ir a China']],
        },
        {
          title: 'El tiempo y las estaciones', icon: '🌦️',
          note: {
            text: '天气怎么样？ = ¿qué tiempo hace? Los adjetivos van con 很 y sin verbo "ser": 今天很冷. Para la lluvia y la nieve se usa 下: 下雨, 下雪.',
            ex: [['今天天气怎么样？', 'jīntiān tiānqì zěnmeyàng?', '¿Qué tiempo hace hoy?'], ['今天很冷', 'jīntiān hěn lěng', 'Hoy hace mucho frío']],
          },
          items: [
            ['天气', 'tiānqì', 'El tiempo (clima)', '🌤️'], ['怎么样', 'zěnmeyàng', '¿Qué tal?'], ['冷', 'lěng', 'Frío', '🥶'], ['热', 'rè', 'Calor', '🥵'],
            ['下雨', 'xià yǔ', 'Llover', '🌧️'], ['下雪', 'xià xuě', 'Nevar', '❄️'], ['春天', 'chūntiān', 'Primavera', '🌸'], ['夏天', 'xiàtiān', 'Verano', '☀️'],
            ['秋天', 'qiūtiān', 'Otoño', '🍂'], ['冬天', 'dōngtiān', 'Invierno', '⛄'],
          ],
          s: [['今天|很|冷', 'Hoy hace frío'], ['明天|下雨', 'Mañana llueve'], ['我|喜欢|秋天', 'Me gusta el otoño']],
        },
      ],
    },
  ],
};
