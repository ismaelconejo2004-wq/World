// Coreano. Progresión basada en "Talk To Me In Korean, Level 1" (lecciones 1-25),
// precedida de un bloque de Hangul.
// Palabra: [escritura, romanización, significado, dibujo?, lo-que-pronuncia-la-voz?]
// Frase:   ['trozo|trozo|trozo', 'traducción']  (los trozos son las fichas para ordenar)
import more from './ko-more.js';

const base = {
  id: 'ko',
  name: 'Coreano',
  native: '한국어',
  glyph: '한',
  voice: 'ko-KR',
  join: ' ',
  levels: [
    {
      title: 'El alfabeto',
      cefr: 'A1',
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
      cefr: 'A1',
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
      cefr: 'A1',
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
      cefr: 'A1',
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
    {
      title: 'Vida diaria',
      cefr: 'A2',
      dialog: {
        title: 'Planes para el fin de semana', intro: 'Minsu le propone un plan a Mina. Repasa el futuro, 하고, las horas y 못.',
        people: { A: 'Minsu', B: 'Mina' },
        lines: [
          ['A', '미나 씨, 주말에 뭐 할 거예요?', 'mina ssi, jumare mwo hal geoyeyo?', 'Mina, ¿qué harás el fin de semana?', '할 거예요'],
          ['B', '토요일에 친구하고 영화를 볼 거예요.', 'toyoire chinguhago yeonghwareul bol geoyeyo.', 'El sábado veré una película con una amiga.', '하고'],
          ['A', '일요일에는요?', 'iryoireneunyo?', '¿Y el domingo?', ''],
          ['B', '일요일에는 쉴 거예요. 왜요?', 'iryoireneun swil geoyeyo. waeyo?', 'El domingo descansaré. ¿Por qué?', '쉴'],
          ['A', '일요일에 같이 점심 먹어요!', 'iryoire gachi jeomsim meogeoyo!', '¡Comamos juntos el domingo!', '같이'],
          ['B', '좋아요! 몇 시에 만나요?', 'joayo! myeot sie mannayo?', '¡Vale! ¿A qué hora quedamos?', '몇 시'],
          ['A', '열두 시 반 어때요?', 'yeoldu si ban eottaeyo?', '¿Qué tal a las doce y media?', '반'],
          ['B', '미안해요, 열두 시에는 못 가요. 한 시는 어때요?', 'mianhaeyo, yeoldu sieneun mot gayo. han sineun eottaeyo?', 'Lo siento, a las doce no puedo. ¿Qué tal a la una?', '못'],
          ['A', '좋아요! 지하철역에서 만나요.', 'joayo! jihacheollyeogeseo mannayo.', '¡Vale! Quedamos en la estación de metro.', '지하철'],
        ],
      },
      units: [
        {
          title: 'Días y horas', icon: '🕒',
          note: {
            text: 'Para la hora se usan los números nativos (한 시, 두 시, 세 시) y para los minutos los sino-coreanos (십 분, 삼십 분). Ojo: delante de un contador 하나 → 한, 둘 → 두, 셋 → 세 y 넷 → 네.',
            ex: [['세 시 십 분', 'se si sip bun', 'Las tres y diez'], ['몇 시예요?', 'myeot siyeyo?', '¿Qué hora es?']],
          },
          items: [
            ['시', 'si', 'Hora (en punto)', '🕐'], ['분', 'bun', 'Minuto'], ['한 시', 'han si', 'La una'], ['두 시', 'du si', 'Las dos'],
            ['반', 'ban', 'Y media'], ['월요일', 'woryoil', 'Lunes'], ['금요일', 'geumyoil', 'Viernes'], ['주말', 'jumal', 'Fin de semana', '🏖️'],
            ['아침', 'achim', 'Mañana (temprano)', '🌅'], ['저녁', 'jeonyeok', 'Tarde-noche / cena', '🌆'],
          ],
          s: [['지금|몇|시예요?', '¿Qué hora es ahora?'], ['두|시|반이에요', 'Son las dos y media'], ['주말에|뭐|해요?', '¿Qué haces el fin de semana?']],
        },
        {
          title: 'Objeto y compañía', icon: '🎧',
          note: {
            text: 'El objeto directo lleva 을 si la palabra acaba en consonante (책을) y 를 si acaba en vocal (커피를). 하고 significa "y" o "con": 친구하고 = con un amigo.',
            ex: [['커피를 마셔요', 'keopireul masyeoyo', 'Bebo café'], ['책을 읽어요', 'chaegeul ilgeoyo', 'Leo un libro']],
          },
          items: [
            ['을 / 를', 'eul / reul', 'Partícula de objeto directo'], ['하고', 'hago', 'Y / con (alguien)'], ['음악', 'eumak', 'Música', '🎵'],
            ['듣다', 'deutda', 'Escuchar (forma de diccionario)'], ['들어요', 'deureoyo', 'Escucho / escuchas', '🎧'],
            ['읽다', 'ikda', 'Leer (forma de diccionario)'], ['읽어요', 'ilgeoyo', 'Leo / lees', '📖'], ['같이', 'gachi', 'Juntos'],
            ['노래', 'norae', 'Canción', '🎤'], ['신문', 'sinmun', 'Periódico', '📰'],
          ],
          s: [['음악을|들어요', 'Escucho música'], ['친구하고|영화를|봐요', 'Veo una película con un amigo'], ['책을|읽어요', 'Leo un libro'], ['같이|커피를|마셔요', 'Tomemos un café juntos']],
        },
        {
          title: 'El futuro', icon: '🔮',
          note: {
            text: 'Para hablar del futuro se añade -ㄹ 거예요 a la raíz si acaba en vocal (가다 → 갈 거예요) y -을 거예요 si acaba en consonante (먹다 → 먹을 거예요). 하다 → 할 거예요.',
            ex: [['내일 영화를 볼 거예요', 'naeil yeonghwareul bol geoyeyo', 'Mañana veré una película']],
          },
          items: [
            ['갈 거예요', 'gal geoyeyo', 'Iré'], ['먹을 거예요', 'meogeul geoyeyo', 'Comeré'], ['볼 거예요', 'bol geoyeyo', 'Veré'],
            ['할 거예요', 'hal geoyeyo', 'Haré'], ['만날 거예요', 'mannal geoyeyo', 'Quedaré (con alguien)'], ['만나다', 'mannada', 'Quedar / encontrarse con'],
            ['쉬다', 'swida', 'Descansar', '😌'], ['여행', 'yeohaeng', 'Viaje', '✈️'], ['다음 주', 'daeum ju', 'La semana que viene'], ['내년', 'naenyeon', 'El año que viene'],
          ],
          s: [['내일|친구를|만날|거예요', 'Mañana quedaré con un amigo'], ['주말에|쉴|거예요', 'El fin de semana descansaré'], ['내년에|한국에|갈|거예요', 'El año que viene iré a Corea']],
        },
        {
          title: 'Poder y saber', icon: '💪',
          note: {
            text: '-(으)ㄹ 수 있어요 = poder o saber hacer algo; -(으)ㄹ 수 없어요 = no poder. Más corto: 못 delante del verbo (못 가요 = no puedo ir). 잘 = bien: 잘해요 = lo hago bien (잘하다 se escribe junto).',
            ex: [['한국말을 할 수 있어요', 'hangungmareul hal su isseoyo', 'Sé hablar coreano'], ['수영 못 해요', 'suyeong mot haeyo', 'No sé nadar']],
          },
          items: [
            ['할 수 있어요', 'hal su isseoyo', 'Puedo / sé hacerlo'], ['할 수 없어요', 'hal su eopseoyo', 'No puedo hacerlo'], ['못', 'mot', 'No poder (delante del verbo)'],
            ['못 가요', 'mot gayo', 'No puedo ir'], ['수영', 'suyeong', 'Natación', '🏊'], ['운전', 'unjeon', 'Conducción', '🚗'],
            ['요리', 'yori', 'Cocina (cocinar)', '🍳'], ['잘', 'jal', 'Bien'], ['조금', 'jogeum', 'Un poco'], ['한국말', 'hangungmal', 'Idioma coreano (hablado)'],
          ],
          s: [['한국말을|조금|할|수|있어요', 'Sé hablar un poco de coreano'], ['수영을|잘해요', 'Nado bien'], ['내일은|못|가요', 'Mañana no puedo ir']],
        },
        {
          title: 'De compras y transporte', icon: '🚇',
          note: {
            text: '로 / 으로 indica el medio: 버스로 (en autobús), 지하철로 (en metro). Tras consonante se usa 으로, salvo si acaba en ㄹ. Para pedir que te enseñen algo: 보여 주세요.',
            ex: [['지하철로 가요', 'jihacheollo gayo', 'Voy en metro'], ['이 옷 보여 주세요', 'i ot boyeo juseyo', 'Enséñeme esta ropa, por favor']],
          },
          items: [
            ['옷', 'ot', 'Ropa', '👕'], ['신발', 'sinbal', 'Zapatos', '👟'], ['가게', 'gage', 'Tienda', '🏪'], ['원', 'won', 'Won (moneda)', '💴'],
            ['보여 주세요', 'boyeo juseyo', 'Enséñemelo, por favor'], ['버스', 'beoseu', 'Autobús', '🚌'], ['지하철', 'jihacheol', 'Metro', '🚇'],
            ['택시', 'taeksi', 'Taxi', '🚕'], ['역', 'yeok', 'Estación', '🚉'], ['로 / 으로', 'ro / euro', 'En (medio de transporte)'],
          ],
          s: [['버스로|가요', 'Voy en autobús'], ['이|신발|보여|주세요', 'Enséñeme estos zapatos, por favor'], ['역이|어디예요?', '¿Dónde está la estación?']],
        },
      ],
    },
  ],
  // Lecturas: un texto corto por nivel con preguntas de comprensión (la primera opción es la correcta).
  readings: [
    {
      level: 1, title: 'En la cafetería', icon: '☕',
      lines: [
        ['안녕하세요. 저는 마리아예요.', 'annyeonghaseyo. jeoneun mariayeyo.', 'Hola. Soy María.'],
        ['저는 스페인 사람이에요.', 'jeoneun seupein saramieyo.', 'Soy española.'],
        ['이 사람은 민수예요.', 'i sarameun minsuyeyo.', 'Esta persona es Minsu.'],
        ['민수는 한국 사람이에요.', 'minsuneun hanguk saramieyo.', 'Minsu es coreano.'],
        ['여기는 카페예요.', 'yeogineun kapeyeyo.', 'Esto es una cafetería.'],
        ['커피 주세요!', 'keopi juseyo!', '¡Un café, por favor!'],
      ],
      questions: [
        ['¿De dónde es María?', 'De España', 'De Corea', 'De China', 'De Suecia'],
        ['¿Quién es Minsu?', 'Un chico coreano', 'Un profesor español', 'El camarero', 'El hermano de María'],
        ['¿Dónde están?', 'En una cafetería', 'En casa', 'En la escuela', 'En el banco'],
        ['¿Qué piden?', 'Café', 'Agua', 'Té', 'Zumo'],
      ],
    },
    {
      level: 2, title: 'Un domingo', icon: '☀️',
      lines: [
        ['어제는 일요일이었어요.', 'eojeneun iryoirieosseoyo.', 'Ayer fue domingo.'],
        ['저는 아침에 빵을 먹었어요.', 'jeoneun achime ppangeul meogeosseoyo.', 'Por la mañana comí pan.'],
        ['그리고 커피를 마셨어요.', 'geurigo keopireul masyeosseoyo.', 'Y bebí café.'],
        ['오후에 친구를 만나고 싶었어요.', 'ohue chingureul mannago sipeosseoyo.', 'Por la tarde quería ver a un amigo.'],
        ['그런데 친구는 바빴어요.', 'geureonde chinguneun bappasseoyo.', 'Pero mi amigo estaba ocupado.'],
        ['그래서 저는 영화를 봤어요.', 'geuraeseo jeoneun yeonghwareul bwasseoyo.', 'Así que vi una película.'],
        ['영화는 재미있었어요!', 'yeonghwaneun jaemiisseosseoyo!', '¡La película fue divertida!'],
      ],
      questions: [
        ['¿Qué día fue ayer?', 'Domingo', 'Lunes', 'Viernes', 'Sábado'],
        ['¿Qué desayunó?', 'Pan y café', 'Arroz y té', 'Nada', 'Fruta y agua'],
        ['¿Por qué no vio a su amigo?', 'Su amigo estaba ocupado', 'Estaba enfermo', 'Llovía', 'Su amigo estaba en Busan'],
        ['¿Qué tal la película?', 'Divertida', 'Aburrida', 'Muy larga', 'Triste'],
      ],
    },
    {
      level: 3, title: 'La familia de Jisu', icon: '👪',
      lines: [
        ['제 이름은 지수예요.', 'je ireumeun jisuyeyo.', 'Me llamo Jisu.'],
        ['저는 스무 살이에요.', 'jeoneun seumu sarieyo.', 'Tengo veinte años.'],
        ['우리 가족은 다섯 명이에요.', 'uri gajogeun daseot myeongieyo.', 'En mi familia somos cinco.'],
        ['엄마, 아빠, 오빠, 동생, 그리고 저예요.', 'eomma, appa, oppa, dongsaeng, geurigo jeoyeyo.', 'Mamá, papá, mi hermano mayor, mi hermano pequeño y yo.'],
        ['우리는 서울에 살아요.', 'urineun seoure sarayo.', 'Vivimos en Seúl.'],
        ['오빠는 부산에서 일해요.', 'oppaneun busaneseo ilhaeyo.', 'Mi hermano mayor trabaja en Busan.'],
        ['저는 오빠를 정말 좋아해요.', 'jeoneun oppareul jeongmal joahaeyo.', 'Quiero mucho a mi hermano mayor.'],
      ],
      questions: [
        ['¿Cuántos años tiene Jisu?', 'Veinte', 'Doce', 'Quince', 'Treinta'],
        ['¿Cuántas personas hay en su familia?', 'Cinco', 'Cuatro', 'Tres', 'Seis'],
        ['¿Dónde vive la familia?', 'En Seúl', 'En Busan', 'En Madrid', 'En Pekín'],
        ['¿Dónde trabaja su hermano mayor?', 'En Busan', 'En Seúl', 'En una cafetería', 'En casa'],
      ],
    },
    {
      level: 4, title: 'Un fin de semana ocupado', icon: '🗓️',
      lines: [
        ['이번 주말에 저는 바빠요.', 'ibeon jumare jeoneun bappayo.', 'Este fin de semana estoy ocupado.'],
        ['토요일 아침에 수영을 할 거예요.', 'toyoil achime suyeongeul hal geoyeyo.', 'El sábado por la mañana iré a nadar.'],
        ['저는 수영을 잘해요.', 'jeoneun suyeongeul jalhaeyo.', 'Nado bien.'],
        ['오후에는 친구하고 가게에 갈 거예요.', 'ohueneun chinguhago gagee gal geoyeyo.', 'Por la tarde iré a una tienda con un amigo.'],
        ['새 신발을 살 거예요.', 'sae sinbareul sal geoyeyo.', 'Compraré zapatos nuevos.'],
        ['일요일에는 쉴 거예요.', 'iryoireneun swil geoyeyo.', 'El domingo descansaré.'],
        ['집에서 음악을 듣고 책을 읽을 거예요.', 'jibeseo eumageul deutgo chaegeul ilgeul geoyeyo.', 'En casa escucharé música y leeré un libro.'],
      ],
      questions: [
        ['¿Qué hará el sábado por la mañana?', 'Nadar', 'Ir de compras', 'Descansar', 'Leer'],
        ['¿Con quién irá a la tienda?', 'Con un amigo', 'Con su madre', 'Solo', 'Con su hermana'],
        ['¿Qué va a comprar?', 'Zapatos', 'Ropa', 'Un libro', 'Comida'],
        ['¿Qué hará el domingo?', 'Descansar en casa', 'Trabajar', 'Viajar', 'Ir al cine'],
      ],
    },
  ],
};

// Temas añadidos (A2 y B1) en ko-more.js: sus lecturas cuentan los temas desde el primero de ese archivo.
export default {
  ...base,
  levels: [...base.levels, ...more.levels],
  readings: [...base.readings, ...more.readings.map((r) => ({ ...r, level: r.level + base.levels.length }))],
};
