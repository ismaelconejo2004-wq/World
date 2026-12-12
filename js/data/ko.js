// Coreano. Progresión basada en "Talk To Me In Korean, Level 1" (lecciones 1-25),
// precedida de un bloque de Hangul.
// Palabra: [escritura, romanización, significado, dibujo?, lo-que-pronuncia-la-voz?]
// Frase:   ['trozo|trozo|trozo', 'traducción']  (los trozos son las fichas para ordenar)
export default {
  id: 'ko',
  name: 'Coreano',
  native: '한국어',
  glyph: '한',
  voice: 'ko-KR',
  join: ' ',
  levels: [
    {
      title: 'El alfabeto',
      units: [
        {
          title: 'Vocales', icon: 'ㅏ',
          note: { text: 'El Hangul se inventó en 1443 para que fuera fácil de aprender. Las vocales se forman con un trazo largo y uno corto. Al escribirlas solas se les pone delante ㅇ, que al principio no suena: 아 = "a".' },
          items: [
            ['ㅏ', 'a', 'a', '', '아'], ['ㅓ', 'eo', 'o abierta', '', '어'], ['ㅗ', 'o', 'o cerrada', '', '오'],
            ['ㅜ', 'u', 'u', '', '우'], ['ㅡ', 'eu', 'u sin redondear los labios', '', '으'], ['ㅣ', 'i', 'i', '', '이'],
            ['ㅐ', 'ae', 'e', '', '애'], ['ㅔ', 'e', 'e (hoy suena igual que ㅐ)', '', '에'],
          ],
        },
        {
          title: 'Vocales con "y" y "w"', icon: 'ㅑ',
          note: { text: 'Un trazo corto extra añade una "y": ㅏ a → ㅑ ya. Combinar ㅗ/ㅜ con otra vocal da una "w": ㅗ + ㅏ = ㅘ wa.' },
          items: [
            ['ㅑ', 'ya', 'ya', '', '야'], ['ㅕ', 'yeo', 'yo abierta', '', '여'], ['ㅛ', 'yo', 'yo', '', '요'],
            ['ㅠ', 'yu', 'yu', '', '유'], ['ㅖ', 'ye', 'ye', '', '예'], ['ㅘ', 'wa', 'ua', '', '와'],
            ['ㅝ', 'wo', 'uo', '', '워'], ['ㅢ', 'ui', 'ɯi (u sin redondear + i)', '', '의'],
          ],
        },
        {
          title: 'Consonantes básicas', icon: 'ㄱ',
          hint: 'Escucha cada consonante unida a la vocal ㅏ.',
          note: { text: 'Las formas imitan la boca: ㄱ es la lengua tocando el fondo del paladar, ㄴ la punta de la lengua tras los dientes, ㅁ los labios cerrados.' },
          items: [
            ['ㄱ', 'g / k', 'g / k', '', '가'], ['ㄴ', 'n', 'n', '', '나'], ['ㄷ', 'd / t', 'd / t', '', '다'],
            ['ㄹ', 'r / l', 'r suave / l', '', '라'], ['ㅁ', 'm', 'm', '', '마'], ['ㅂ', 'b / p', 'b / p', '', '바'],
            ['ㅅ', 's', 's', '', '사'], ['ㅇ', '— / ng', 'muda al inicio, "ng" al final', '', '앙'],
          ],
        },
        {
          title: 'Más consonantes', icon: 'ㅊ',
          note: { text: 'Un trazo extra añade aire (consonantes aspiradas: ㅋ ㅌ ㅍ ㅊ). Doblar la letra la hace tensa, sin aire (ㄲ ㄸ ㅃ ㅆ ㅉ).' },
          items: [
            ['ㅈ', 'j', 'y / ch suave', '', '자'], ['ㅊ', 'ch', 'ch con aire', '', '차'], ['ㅋ', 'k', 'k con aire', '', '카'],
            ['ㅌ', 't', 't con aire', '', '타'], ['ㅍ', 'p', 'p con aire', '', '파'], ['ㅎ', 'h', 'h aspirada (j suave)', '', '하'],
            ['ㄲ', 'kk', 'k tensa, sin aire', '', '까'], ['ㅆ', 'ss', 's tensa', '', '싸'],
          ],
        },
        {
          title: 'Leer sílabas', icon: '🌳',
          note: {
            text: 'Las letras se agrupan en bloques de una sílaba: consonante + vocal (+ consonante final). Si la vocal es vertical va a la derecha; si es horizontal, debajo.',
            ex: [['나 = ㄴ + ㅏ', 'na', 'vocal a la derecha'], ['무 = ㅁ + ㅜ', 'mu', 'vocal debajo'], ['밥 = ㅂ + ㅏ + ㅂ', 'bap', 'con consonante final']],
          },
          items: [
            ['우유', 'uyu', 'Leche', '🥛'], ['아이', 'ai', 'Niño/a', '🧒'], ['오이', 'oi', 'Pepino', '🥒'],
            ['바다', 'bada', 'Mar', '🌊'], ['나무', 'namu', 'Árbol', '🌳'], ['모자', 'moja', 'Gorro', '🧢'],
            ['사자', 'saja', 'León', '🦁'], ['하마', 'hama', 'Hipopótamo', '🦛'],
          ],
        },
      ],
    },
    {
      title: 'Primeras conversaciones',
      dialog: {
        title: 'En la cafetería', intro: 'Minsu y Mina se conocen en una cafetería. Fíjate en 이에요 / 예요 y en cómo se piden las cosas.',
        people: { A: 'Minsu', B: 'Mina' },
        lines: [
          ['A', '안녕하세요!', 'annyeonghaseyo!', '¡Hola!', '안녕하세요'],
          ['B', '안녕하세요. 반갑습니다.', 'annyeonghaseyo. bangapseumnida.', 'Hola. Encantada.', '반갑습니다'],
          ['A', '저는 민수예요. 학생이에요.', 'jeoneun minsu-yeyo. haksaeng-ieyo.', 'Yo soy Minsu. Soy estudiante.', '학생'],
          ['B', '저는 미나예요. 선생님이에요.', 'jeoneun mina-yeyo. seonsaengnim-ieyo.', 'Yo soy Mina. Soy profesora.', '선생님'],
          ['A', '이거 뭐예요?', 'igeo mwoyeyo?', '¿Qué es esto?', '뭐'],
          ['B', '커피예요. 맛있어요!', 'keopi-yeyo. masisseoyo!', 'Es café. ¡Está rico!', '맛있어요'],
          ['A', '저기요! 커피 주세요.', 'jeogiyo! keopi juseyo.', '¡Disculpe! Un café, por favor.', '주세요'],
          ['B', '네. 잘 먹겠습니다!', 'ne. jal meokgetseumnida!', 'Vale. ¡Que aproveche!', '네'],
        ],
      },
      units: [
        {
          title: 'Saludos y cortesía', icon: '👋',
          note: {
            text: '네 y 아니요 no son exactamente "sí" y "no": expresan acuerdo o desacuerdo con lo que dijo la otra persona. A "¿No te gusta el café?", si no te gusta, respondes 네 ("correcto, no me gusta").',
            ex: [['커피 안 좋아해요?', 'keopi an joahaeyo?', '¿No te gusta el café?'], ['네, 안 좋아해요', 'ne, an joahaeyo', 'No, no me gusta (lit. "correcto")']],
          },
          items: [
            ['안녕하세요', 'annyeonghaseyo', 'Hola'], ['감사합니다', 'gamsahamnida', 'Gracias'],
            ['네', 'ne', 'Sí (estoy de acuerdo)'], ['아니요', 'aniyo', 'No (no es así)'],
            ['안녕히 가세요', 'annyeonghi gaseyo', 'Adiós (a quien se va)'], ['안녕히 계세요', 'annyeonghi gyeseyo', 'Adiós (a quien se queda)'],
            ['죄송합니다', 'joesonghamnida', 'Lo siento'], ['저기요', 'jeogiyo', '¡Disculpe! (para llamar a alguien)'],
            ['괜찮아요', 'gwaenchanayo', 'Está bien / no pasa nada'], ['반갑습니다', 'bangapseumnida', 'Encantado/a'],
          ],
          s: [['안녕히|계세요', 'Adiós (a quien se queda)'], ['아니요,|괜찮아요', 'No, no pasa nada'], ['네,|감사합니다', 'Sí, gracias']],
        },
        {
          title: 'Ser: 이에요 / 예요', icon: '🎒',
          note: {
            text: 'Sustantivo + 이에요 / 예요 = "es…". Tras consonante final se usa 이에요; tras vocal, 예요. Con tono de pregunta se convierte en "¿es…?".',
            ex: [['물이에요', 'mul-ieyo', 'Es agua'], ['학교예요', 'hakgyo-yeyo', 'Es una escuela'], ['뭐예요?', 'mwoyeyo?', '¿Qué es?']],
          },
          items: [
            ['물', 'mul', 'Agua', '💧'], ['학교', 'hakgyo', 'Escuela', '🏫'], ['친구', 'chingu', 'Amigo/a', '🤝'],
            ['사람', 'saram', 'Persona', '🧑'], ['학생', 'haksaeng', 'Estudiante', '🎒'], ['선생님', 'seonsaengnim', 'Profesor/a', '🧑‍🏫'],
            ['핸드폰', 'haendeupon', 'Móvil', '📱'], ['이거', 'igeo', 'Esto'], ['뭐', 'mwo', 'Qué'], ['저', 'jeo', 'Yo (forma educada)'],
          ],
          s: [['이거|뭐예요?', '¿Qué es esto?'], ['이거|핸드폰이에요', 'Esto es un móvil'], ['저는|학생이에요', 'Soy estudiante'], ['저는|선생님이에요', 'Soy profesor/a']],
        },
        {
          title: 'Esto, eso y aquello', icon: '☂️',
          note: {
            text: '이 (este, cerca de mí), 그 (ese, cerca de ti) y 저 (aquel, lejos) van delante de un sustantivo. Para decir "esto" a secas se añade 거 (cosa): 이거, 그거, 저거. Para negar: sustantivo + 아니에요.',
            ex: [['이 책', 'i chaek', 'Este libro'], ['그거 우산 아니에요', 'geugeo usan anieyo', 'Eso no es un paraguas']],
          },
          items: [
            ['이', 'i', 'Este/a (cerca de mí)'], ['그', 'geu', 'Ese/a (cerca de ti)'], ['저', 'jeo', 'Aquel/la (lejos)'],
            ['그거', 'geugeo', 'Eso'], ['저거', 'jeogeo', 'Aquello'], ['아니에요', 'anieyo', 'No es'],
            ['책', 'chaek', 'Libro', '📕'], ['가방', 'gabang', 'Bolso / mochila', '👜'], ['우산', 'usan', 'Paraguas', '☂️'],
          ],
          s: [['이거|책이에요', 'Esto es un libro'], ['저거|뭐예요?', '¿Qué es aquello?'], ['그거|가방|아니에요', 'Eso no es un bolso']],
        },
        {
          title: 'Tener, haber y pedir', icon: '🍎',
          note: {
            text: '있어요 significa "hay" o "tengo"; 없어요, "no hay" o "no tengo". Para pedir algo: cosa + 주세요 ("deme, por favor").',
            ex: [['사과 있어요?', 'sagwa isseoyo?', '¿Tienes manzanas?'], ['맥주 주세요', 'maekju juseyo', 'Una cerveza, por favor']],
          },
          items: [
            ['있어요', 'isseoyo', 'Hay / tengo'], ['없어요', 'eopseoyo', 'No hay / no tengo'], ['주세요', 'juseyo', 'Deme, por favor'],
            ['사과', 'sagwa', 'Manzana', '🍎'], ['돈', 'don', 'Dinero', '💰'], ['시간', 'sigan', 'Tiempo', '⏰'],
            ['맥주', 'maekju', 'Cerveza', '🍺'], ['콜라', 'kolla', 'Refresco de cola', '🥤'], ['장갑', 'janggap', 'Guantes', '🧤'],
          ],
          s: [['사과|있어요?', '¿Tienes manzanas?'], ['시간|없어요', 'No tengo tiempo'], ['콜라|주세요', 'Una cola, por favor'], ['돈|없어요', 'No tengo dinero']],
        },
        {
          title: 'En la mesa', icon: '🍚',
          note: { text: 'Antes de comer se dice 잘 먹겠습니다 ("voy a comer bien") y al terminar 잘 먹었습니다 ("he comido bien"). Se usan como agradecimiento a quien invita o cocina.' },
          items: [
            ['맛있어요', 'masisseoyo', 'Está rico', '😋'], ['맛없어요', 'madeopseoyo', 'No está rico'],
            ['잘 먹겠습니다', 'jal meokgetseumnida', '¡Que aproveche! (antes de comer)'], ['잘 먹었습니다', 'jal meogeotseumnida', 'Gracias por la comida (después)'],
            ['김치', 'gimchi', 'Kimchi', '🥬'], ['밥', 'bap', 'Arroz / comida', '🍚'], ['고기', 'gogi', 'Carne', '🥩'],
            ['피자', 'pija', 'Pizza', '🍕'], ['케이크', 'keikeu', 'Pastel', '🍰'], ['커피', 'keopi', 'Café', '☕'],
          ],
          s: [['김치|맛있어요', 'El kimchi está rico'], ['뭐가|맛있어요?', '¿Qué está rico?'], ['이|케이크|맛없어요', 'Este pastel no está rico'], ['커피|주세요', 'Un café, por favor']],
        },
        {
          title: 'Partículas de tema y sujeto', icon: '🏷️',
          note: {
            text: '은/는 marca el tema ("en cuanto a…"): 은 tras consonante, 는 tras vocal. 이/가 marca el sujeto: 이 tras consonante, 가 tras vocal. 는 también contrasta: 내일은 일해요 = "mañana (a diferencia de hoy) trabajo".',
            ex: [['저는 학생이에요', 'jeoneun haksaeng-ieyo', 'Yo soy estudiante'], ['날씨가 좋아요', 'nalssiga joayo', 'Hace buen tiempo']],
          },
          items: [
            ['은 / 는', 'eun / neun', 'Partícula de tema ("en cuanto a…")', '', '저는'], ['이 / 가', 'i / ga', 'Partícula de sujeto', '', '제가'],
            ['저는', 'jeoneun', 'Yo (como tema)'], ['제가', 'jega', 'Yo (como sujeto)'], ['오늘', 'oneul', 'Hoy', '📅'],
            ['내일', 'naeil', 'Mañana', '🌅'], ['일해요', 'ilhaeyo', 'Trabajo / trabaja', '💼'], ['좋아요', 'joayo', 'Es bueno / me parece bien', '👍'],
            ['날씨', 'nalssi', 'El tiempo (clima)', '🌤️'], ['누가', 'nuga', '¿Quién? (como sujeto)'],
          ],
          s: [['저는|학생이에요', 'Yo soy estudiante'], ['내일은|일해요', 'Mañana trabajo'], ['날씨가|좋아요', 'Hace buen tiempo'], ['누가|학생이에요?', '¿Quién es estudiante?']],
        },
      ],
    },
    {
      title: 'Verbos',
      dialog: {
        title: 'Un regalo', intro: 'Hyeonju le cuenta a Minsu qué hizo ayer. Busca los verbos en pasado (-았어요 / -었어요).',
        people: { A: 'Hyeonju', B: 'Minsu' },
        lines: [
          ['A', '어제 뭐 했어요?', 'eoje mwo haesseoyo?', '¿Qué hiciste ayer?', '했어요'],
          ['B', '영화 봤어요. 현주 씨는요?', 'yeonghwa bwasseoyo. hyeonju ssineunyo?', 'Vi una película. ¿Y tú, Hyeonju?', '봤어요'],
          ['A', '저는 선물 샀어요.', 'jeoneun seonmul sasseoyo.', 'Yo compré un regalo.', '샀어요'],
          ['B', '진짜요? 누구 선물이에요?', 'jinjjayo? nugu seonmurieyo?', '¿De verdad? ¿Para quién es?', '진짜'],
          ['A', '오늘 미나 생일이에요.', 'oneul mina saengirieyo.', 'Hoy es el cumpleaños de Mina.', '생일'],
          ['B', '아! 저도 가고 싶어요.', 'a! jeodo gago sipeoyo.', '¡Ah! Yo también quiero ir.', '가고 싶어요'],
          ['A', '좋아요! 우리 피자 먹어요.', 'joayo! uri pija meogeoyo.', '¡Vale! Comemos pizza.', '먹어요'],
          ['B', '저는 피자 좋아해요!', 'jeoneun pija joahaeyo!', '¡A mí me gusta la pizza!', '좋아해요'],
        ],
      },
      units: [
        {
          title: 'Querer hacer algo', icon: '🎬',
          note: {
            text: 'Los verbos del diccionario acaban en 다. Quita 다 y añade 고 싶어요 para decir "quiero…". En coreano el verbo va siempre al final.',
            ex: [['가다 → 가고 싶어요', 'gada → gago sipeoyo', 'Ir → quiero ir'], ['먹다 → 먹고 싶어요', 'meokda → meokgo sipeoyo', 'Comer → quiero comer']],
          },
          items: [
            ['가다', 'gada', 'Ir'], ['먹다', 'meokda', 'Comer', '🍴'], ['보다', 'boda', 'Ver', '👀'], ['사다', 'sada', 'Comprar', '🛍️'],
            ['하다', 'hada', 'Hacer'], ['마시다', 'masida', 'Beber', '🥤'], ['가고 싶어요', 'gago sipeoyo', 'Quiero ir'],
            ['먹고 싶어요', 'meokgo sipeoyo', 'Quiero comer'], ['더', 'deo', 'Más'], ['영화', 'yeonghwa', 'Película', '🎬'],
          ],
          s: [['피자|먹고|싶어요', 'Quiero comer pizza'], ['한국에|가고|싶어요', 'Quiero ir a Corea'], ['뭐|하고|싶어요?', '¿Qué quieres hacer?'], ['영화|보고|싶어요', 'Quiero ver una película']],
        },
        {
          title: 'Presente', icon: '📖',
          note: {
            text: 'Si la raíz termina en ㅏ u ㅗ se añade 아요 (가 → 가요, 보 → 봐요); si no, 어요 (먹 → 먹어요, 마시 → 마셔요); 하다 siempre da 해요. Vale para yo, tú, él…: el contexto lo aclara.',
            ex: [['저는 커피 마셔요', 'jeoneun keopi masyeoyo', 'Bebo café']],
          },
          items: [
            ['가요', 'gayo', 'Voy / va'], ['먹어요', 'meogeoyo', 'Como / come'], ['봐요', 'bwayo', 'Veo / ve'],
            ['사요', 'sayo', 'Compro / compra'], ['해요', 'haeyo', 'Hago / hace'], ['마셔요', 'masyeoyo', 'Bebo / bebe'],
            ['공부해요', 'gongbuhaeyo', 'Estudio / estudia', '✏️'], ['좋아해요', 'joahaeyo', 'Me gusta (algo)', '❤️'],
            ['한국어', 'hangugeo', 'Idioma coreano'], ['지금', 'jigeum', 'Ahora'],
          ],
          s: [['저는|커피|마셔요', 'Bebo café'], ['한국어|공부해요', 'Estudio coreano'], ['지금|뭐|해요?', '¿Qué haces ahora?'], ['저는|김치|좋아해요', 'Me gusta el kimchi']],
        },
        {
          title: 'Pasado', icon: '🎁',
          note: {
            text: 'Pasado: raíz con ㅏ/ㅗ + 았어요 (가 → 갔어요); otra vocal + 었어요 (먹 → 먹었어요); 하다 → 했어요.',
            ex: [['어제 뭐 했어요?', 'eoje mwo haesseoyo?', '¿Qué hiciste ayer?']],
          },
          items: [
            ['갔어요', 'gasseoyo', 'Fui / fue'], ['먹었어요', 'meogeosseoyo', 'Comí / comió'], ['봤어요', 'bwasseoyo', 'Vi / vio'],
            ['샀어요', 'sasseoyo', 'Compré / compró'], ['했어요', 'haesseoyo', 'Hice / hizo'], ['왔어요', 'wasseoyo', 'Vine / vino'],
            ['마셨어요', 'masyeosseoyo', 'Bebí / bebió'], ['어제', 'eoje', 'Ayer'], ['선물', 'seonmul', 'Regalo', '🎁'], ['생일', 'saengil', 'Cumpleaños', '🎂'],
          ],
          s: [['어제|뭐|했어요?', '¿Qué hiciste ayer?'], ['영화|봤어요', 'Vi una película'], ['선물|샀어요', 'Compré un regalo'], ['어제|피자|먹었어요', 'Ayer comí pizza']],
        },
        {
          title: 'Decir que no', icon: '🌶️',
          note: {
            text: 'Hay dos formas de negar un verbo: 안 delante (안 가요) o raíz + 지 않아요 (가지 않아요). Significan lo mismo; 안 es más coloquial.',
            ex: [['이거 매워요?', 'igeo maewoyo?', '¿Esto pica?'], ['아니요, 안 매워요', 'aniyo, an maewoyo', 'No, no pica']],
          },
          items: [
            ['안', 'an', 'No (delante del verbo)'], ['안 가요', 'an gayo', 'No voy'], ['안 먹어요', 'an meogeoyo', 'No como'],
            ['가지 않아요', 'gaji anayo', 'No voy (forma -지 않아요)'], ['매워요', 'maewoyo', 'Pica', '🌶️'], ['진짜', 'jinjja', 'De verdad'],
            ['비싸요', 'bissayo', 'Es caro', '💸'], ['싸요', 'ssayo', 'Es barato'], ['바빠요', 'bappayo', 'Estoy ocupado/a'],
          ],
          s: [['이거|매워요?', '¿Esto pica?'], ['아니요,|안|매워요', 'No, no pica'], ['진짜|비싸요', 'Es carísimo'], ['오늘|안|바빠요', 'Hoy no estoy ocupado/a']],
        },
      ],
    },
    {
      title: 'Preguntas, números y lugares',
      dialog: {
        title: '¿Cuánto cuesta?', intro: 'Un viajero entra en una cafetería de Seúl. Repasa las preguntas, los números y 에서.',
        people: { A: 'Cliente', B: 'Camarera' },
        lines: [
          ['A', '저기요, 화장실 어디예요?', 'jeogiyo, hwajangsil eodiyeyo?', 'Disculpe, ¿dónde está el baño?', '어디'],
          ['B', '저기 있어요.', 'jeogi isseoyo.', 'Está allí.', '있어요'],
          ['A', '감사합니다. 이거 얼마예요?', 'gamsahamnida. igeo eolmayeyo?', 'Gracias. ¿Cuánto cuesta esto?', '얼마'],
          ['B', '오천 원이에요.', 'ocheon wonieyo.', 'Son cinco mil wones.', ''],
          ['A', '커피 하나 주세요.', 'keopi hana juseyo.', 'Un café, por favor.', '하나'],
          ['B', '네. 한국 사람이에요?', 'ne. hanguk saramieyo?', 'Vale. ¿Es usted coreano?', '사람'],
          ['A', '아니요. 서울에서 일해요.', 'aniyo. seoureseo ilhaeyo.', 'No. Trabajo en Seúl.', '에서'],
          ['B', '진짜요? 한국어 공부해요?', 'jinjjayo? hangugeo gongbuhaeyo?', '¿De verdad? ¿Estudia coreano?', '공부해요'],
          ['A', '네, 지금 공부해요!', 'ne, jigeum gongbuhaeyo!', 'Sí, ¡ahora estudio!', '지금'],
        ],
      },
      units: [
        {
          title: 'Preguntas', icon: '❓',
          note: { text: 'Las palabras interrogativas van donde iría la respuesta, normalmente antes del verbo: 어디 가요? = "¿adónde vas?".' },
          items: [
            ['뭐', 'mwo', 'Qué'], ['어디', 'eodi', 'Dónde'], ['언제', 'eonje', 'Cuándo'], ['누구', 'nugu', 'Quién'],
            ['왜', 'wae', 'Por qué'], ['어떻게', 'eotteoke', 'Cómo'], ['몇', 'myeot', 'Cuántos'], ['얼마', 'eolma', 'Cuánto (precio)'],
            ['누구예요?', 'nuguyeyo?', '¿Quién es?'], ['화장실', 'hwajangsil', 'Baño', '🚻'],
          ],
          s: [['화장실|어디예요?', '¿Dónde está el baño?'], ['언제|왔어요?', '¿Cuándo viniste?'], ['왜|전화했어요?', '¿Por qué llamaste?'], ['이거|얼마예요?', '¿Cuánto cuesta esto?'], ['어떻게|왔어요?', '¿Cómo has venido?']],
        },
        {
          title: 'Números sino-coreanos', icon: '3',
          note: {
            text: 'Se usan para dinero, fechas, minutos y teléfonos. Se combinan como piezas: 11 = 십일 (diez-uno), 20 = 이십 (dos-diez), 35 = 삼십오.',
            ex: [['이거 천 원이에요', 'igeo cheon wonieyo', 'Esto cuesta 1.000 wones']],
          },
          items: [
            ['일', 'il', '1'], ['이', 'i', '2'], ['삼', 'sam', '3'], ['사', 'sa', '4'], ['오', 'o', '5'], ['육', 'yuk', '6'],
            ['칠', 'chil', '7'], ['팔', 'pal', '8'], ['구', 'gu', '9'], ['십', 'sip', '10'], ['백', 'baek', '100'],
            ['천', 'cheon', '1.000'], ['만', 'man', '10.000'],
          ],
          s: [['이거|천|원이에요', 'Esto cuesta 1.000 wones'], ['만|원|있어요', 'Tengo 10.000 wones']],
        },
        {
          title: 'Números nativos y edad', icon: '🎂',
          note: {
            text: 'Para contar cosas y decir la edad se usan los números nativos. Delante de un contador cambian: 하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네, 스물 → 스무. 살 cuenta años y 개, cosas.',
            ex: [['한 살', 'han sal', 'Un año'], ['사과 세 개', 'sagwa se gae', 'Tres manzanas']],
          },
          items: [
            ['하나', 'hana', '1'], ['둘', 'dul', '2'], ['셋', 'set', '3'], ['넷', 'net', '4'], ['다섯', 'daseot', '5'],
            ['여섯', 'yeoseot', '6'], ['일곱', 'ilgop', '7'], ['여덟', 'yeodeol', '8'], ['아홉', 'ahop', '9'], ['열', 'yeol', '10'],
            ['스물', 'seumul', '20'], ['살', 'sal', 'Años (de edad)'],
          ],
          s: [['몇|살이에요?', '¿Cuántos años tienes?'], ['스무|살이에요', 'Tengo 20 años'], ['사과|세|개|주세요', 'Tres manzanas, por favor']],
        },
        {
          title: 'Lugares: a, en, desde, hasta', icon: '🏠',
          note: {
            text: '에 marca el destino o dónde está algo (집에 가요, "voy a casa"). 에서 marca dónde ocurre una acción (카페에서 공부해요) o el origen. "De… a…": con lugares 에서…까지; con tiempo 부터…까지.',
            ex: [['서울에서 부산까지', 'seoul-eseo busan-kkaji', 'De Seúl a Busan'], ['지금부터', 'jigeum-buteo', 'Desde ahora']],
          },
          items: [
            ['집', 'jip', 'Casa', '🏠'], ['회사', 'hoesa', 'Empresa / oficina', '🏢'], ['카페', 'kape', 'Cafetería', '☕'],
            ['한국', 'hanguk', 'Corea'], ['서울', 'seoul', 'Seúl', '🏙️'], ['에', 'e', 'A / en (destino, ubicación)'],
            ['에서', 'eseo', 'En (donde ocurre algo) / desde'], ['부터', 'buteo', 'Desde (tiempo)'], ['까지', 'kkaji', 'Hasta'],
          ],
          s: [['집에|가요', 'Voy a casa'], ['카페에서|공부해요', 'Estudio en la cafetería'], ['서울에서|부산까지', 'De Seúl a Busan'], ['지금부터|내일까지', 'Desde ahora hasta mañana']],
        },
        {
          title: 'Familia y gente', icon: '👪',
          note: { text: 'En coreano los hermanos se nombran según quién habla: un chico llama 형 a su hermano mayor; una chica, 오빠. Para la hermana mayor: 누나 (chico) y 언니 (chica).' },
          items: [
            ['엄마', 'eomma', 'Mamá'], ['아빠', 'appa', 'Papá'], ['형', 'hyeong', 'Hermano mayor (dicho por un chico)'],
            ['오빠', 'oppa', 'Hermano mayor (dicho por una chica)'], ['누나', 'nuna', 'Hermana mayor (dicho por un chico)'],
            ['언니', 'eonni', 'Hermana mayor (dicho por una chica)'], ['동생', 'dongsaeng', 'Hermano/a menor'],
            ['할머니', 'halmeoni', 'Abuela', '👵'], ['할아버지', 'harabeoji', 'Abuelo', '👴'], ['가족', 'gajok', 'Familia', '👪'],
          ],
          s: [['동생|있어요?', '¿Tienes hermanos menores?'], ['우리|가족이에요', 'Es mi familia']],
        },
        {
          title: 'Frases útiles', icon: '💬',
          items: [
            ['이거 얼마예요?', 'igeo eolmayeyo?', '¿Cuánto cuesta esto?'], ['몰라요', 'mollayo', 'No lo sé'],
            ['이거 주세요', 'igeo juseyo', 'Esto, por favor'], ['사랑해요', 'saranghaeyo', 'Te quiero', '❤️'],
            ['잘 자요', 'jal jayo', 'Buenas noches (que duermas bien)', '🌙'], ['알겠어요', 'algesseoyo', 'Entendido'],
            ['천천히 말해 주세요', 'cheoncheonhi malhae juseyo', 'Habla más despacio, por favor'], ['생일 축하해요', 'saengil chukahaeyo', '¡Feliz cumpleaños!', '🎉'],
          ],
          s: [['천천히|말해|주세요', 'Habla más despacio, por favor'], ['생일|축하해요', '¡Feliz cumpleaños!']],
        },
      ],
    },
  ],
};
