// Japonés. Primero los dos silabarios (hiragana y katakana) y después un A1 con la progresión habitual
// de los manuales de iniciación (tipo Genki I / Minna no Nihongo I): です, これ/それ/あれ, números,
// verbos en -ます, partículas de lugar, familia, adjetivos -い / -な y frases útiles.
// Palabra: [escritura, rōmaji Hepburn, significado, dibujo?, lo-que-pronuncia-la-voz?, furigana?]
//   La furigana (lectura en kana) es obligatoria si la palabra lleva kanji: la app la muestra encima
//   y permite responder en kana. Los tests comprueban que la furigana cuadra con el rōmaji.
// Frase:   ['trozo|trozo', 'traducción']  (el japonés no separa palabras: join = '')
const ja = {
  id: 'ja',
  name: 'Japonés',
  native: '日本語',
  glyph: 'あ',
  voice: 'ja-JP',
  join: '',
  levels: [
    {
      title: 'Hiragana y katakana',
      cefr: 'A1',
      units: [
        {
          title: 'Vocales y K', icon: 'あ',
          note: {
            text: 'El japonés se escribe con tres sistemas: hiragana (palabras japonesas y gramática), katakana (palabras extranjeras) y kanji (caracteres de origen chino). Los dos silabarios tienen 46 signos básicos y cada uno es una sílaba. Las cinco vocales suenan como en español.',
            ex: [['あい', 'ai', 'Amor'], ['かお', 'kao', 'Cara']],
          },
          items: [
            ['あ', 'a', 'a'], ['い', 'i', 'i'], ['う', 'u', 'u'], ['え', 'e', 'e'], ['お', 'o', 'o'],
            ['か', 'ka', 'ka'], ['き', 'ki', 'ki'], ['く', 'ku', 'ku'], ['け', 'ke', 'ke'], ['こ', 'ko', 'ko'],
          ],
        },
        {
          title: 'S y T', icon: 'さ',
          note: { text: 'Tres sílabas no siguen el patrón: し se lee «shi», ち «chi» y つ «tsu». La u de す suele ser casi muda: です suena «des».' },
          items: [
            ['さ', 'sa', 'sa'], ['し', 'shi', 'shi (no «si»)'], ['す', 'su', 'su (la u casi no suena)'], ['せ', 'se', 'se'], ['そ', 'so', 'so'],
            ['た', 'ta', 'ta'], ['ち', 'chi', 'chi'], ['つ', 'tsu', 'tsu, como en «tsunami»'], ['て', 'te', 'te'], ['と', 'to', 'to'],
          ],
        },
        {
          title: 'N y H', icon: 'な',
          note: { text: 'La h es una «j» muy suave. ふ se dice soplando con los labios: «fu». は y へ, cuando son partículas, se leen «wa» y «e».' },
          items: [
            ['な', 'na', 'na'], ['に', 'ni', 'ni'], ['ぬ', 'nu', 'nu'], ['ね', 'ne', 'ne'], ['の', 'no', 'no'],
            ['は', 'ha', 'ha (como partícula, «wa»)'], ['ひ', 'hi', 'hi'], ['ふ', 'fu', 'fu (soplando)'], ['へ', 'he', 'he (como partícula, «e»)'], ['ほ', 'ho', 'ho'],
          ],
        },
        {
          title: 'M y Y', icon: 'ま',
          note: { text: 'Solo hay tres sílabas con y: や, ゆ, よ. Escritas en pequeño detrás de una sílaba en i forman una sola: き + ゃ = きゃ «kya».' },
          items: [
            ['ま', 'ma', 'ma'], ['み', 'mi', 'mi'], ['む', 'mu', 'mu'], ['め', 'me', 'me'], ['も', 'mo', 'mo'],
            ['や', 'ya', 'ya'], ['ゆ', 'yu', 'yu'], ['よ', 'yo', 'yo'],
          ],
        },
        {
          title: 'R, W y ん', icon: 'ら',
          note: { text: 'La r japonesa es siempre suave, como en «pero». を solo se usa como partícula de objeto y se lee «o». ん es la única consonante que va sola y dura una sílaba entera.' },
          items: [
            ['ら', 'ra', 'ra (r suave)'], ['り', 'ri', 'ri'], ['る', 'ru', 'ru'], ['れ', 're', 're'], ['ろ', 'ro', 'ro'],
            ['わ', 'wa', 'wa'], ['を', 'o', 'o (solo como partícula)'], ['ん', 'n', 'n (sílaba sola)'],
          ],
        },
        {
          title: 'Tenten, maru y pequeñas', icon: 'が',
          note: {
            text: 'Dos rayitas (tenten ゛) hacen sonora la consonante: か → が, さ → ざ, た → だ, は → ば. Un circulito (maru ゜) convierte la h en p: は → ぱ. Una っ pequeña dobla la consonante siguiente con una pausa: きって «kitte».',
            ex: [['かき → かぎ', 'kaki → kagi', 'Caqui → llave'], ['きて → きって', 'kite → kitte', 'Ven → sello']],
          },
          items: [
            ['が', 'ga', 'ga (como en «gato»)'], ['ざ', 'za', 'za (s sonora)'], ['だ', 'da', 'da'], ['ば', 'ba', 'ba'], ['ぱ', 'pa', 'pa'],
            ['じ', 'ji', 'ji (como en inglés «jeans»)'], ['ぶ', 'bu', 'bu'], ['ぴ', 'pi', 'pi'], ['きゃ', 'kya', 'kya (き + ゃ pequeña)'], ['しょ', 'sho', 'sho (し + ょ pequeña)'],
          ],
        },
        {
          title: 'Leer en hiragana', icon: '🐱',
          note: { text: 'Con el hiragana ya puedes leer cualquier palabra japonesa. Las vocales largas se escriben añadiendo una vocal: おばあさん «obāsan» (abuela) es distinto de おばさん «obasan» (tía).' },
          items: [
            ['いぬ', 'inu', 'Perro', '🐕'], ['ねこ', 'neko', 'Gato', '🐱'], ['さかな', 'sakana', 'Pez / pescado', '🐟'],
            ['すし', 'sushi', 'Sushi', '🍣'], ['さくら', 'sakura', 'Flor de cerezo', '🌸'], ['くつ', 'kutsu', 'Zapatos', '👟'],
            ['かさ', 'kasa', 'Paraguas', '☂️'], ['きって', 'kitte', 'Sello (de correos)', '✉️'], ['おばあさん', 'obāsan', 'Abuela', '👵'],
            ['ひこうき', 'hikōki', 'Avión', '✈️'],
          ],
        },
        {
          title: 'Katakana', icon: 'ア',
          note: { text: 'El katakana tiene los mismos sonidos que el hiragana, con trazos más rectos. Cuidado con las parejas parecidas: シ «shi» y ツ «tsu» (los trazos cortos van hacia arriba en シ y hacia abajo en ツ), y ソ «so» y ン «n».' },
          items: [
            ['ア', 'a', 'a (katakana)'], ['カ', 'ka', 'ka (katakana)'], ['サ', 'sa', 'sa (katakana)'], ['タ', 'ta', 'ta (katakana)'], ['ナ', 'na', 'na (katakana)'],
            ['ハ', 'ha', 'ha (katakana)'], ['シ', 'shi', 'shi (trazos hacia arriba)'], ['ツ', 'tsu', 'tsu (trazos hacia abajo)'], ['ソ', 'so', 'so (trazo vertical)'], ['ン', 'n', 'n (trazo desde abajo)'],
          ],
        },
        {
          title: 'Palabras en katakana', icon: '☕',
          note: { text: 'Las palabras que vienen de otras lenguas se escriben en katakana y se adaptan a las sílabas japonesas. La raya ー alarga la vocal: コーヒー «kōhī».' },
          items: [
            ['コーヒー', 'kōhī', 'Café', '☕'], ['パン', 'pan', 'Pan', '🍞'], ['テレビ', 'terebi', 'Televisión', '📺'],
            ['カメラ', 'kamera', 'Cámara', '📷'], ['ホテル', 'hoteru', 'Hotel', '🏨'], ['タクシー', 'takushī', 'Taxi', '🚕'],
            ['アイスクリーム', 'aisukurīmu', 'Helado', '🍦'], ['スペイン', 'supein', 'España', '🇪🇸'], ['ビール', 'bīru', 'Cerveza', '🍺'],
            ['トイレ', 'toire', 'Baño / aseo', '🚻'],
          ],
        },
      ],
    },
    {
      title: 'Primeras conversaciones',
      cefr: 'A1',
      dialog: {
        title: 'Encantado de conocerte', intro: 'Ken y Lucía se conocen en la universidad. Fíjate en は (se lee «wa»), です y か para preguntar.',
        people: { A: 'Ken', B: 'Lucía' },
        lines: [
          ['A', 'はじめまして。けんです。', 'hajimemashite. ken desu.', 'Encantado. Soy Ken.', 'はじめまして'],
          ['B', 'はじめまして。ルシアです。スペイン人です。', 'hajimemashite. rushia desu. supeinjin desu.', 'Encantada. Soy Lucía. Soy española.', 'スペイン人'],
          ['A', 'そうですか。ルシアさんは学生ですか。', 'sō desu ka. rushia-san wa gakusei desu ka.', 'Ah, ¿sí? Lucía, ¿eres estudiante?', '学生'],
          ['B', 'はい、学生です。けんさんは？', 'hai, gakusei desu. ken-san wa?', 'Sí, soy estudiante. ¿Y tú, Ken?', 'はい'],
          ['A', '私は先生です。日本語の先生です。', 'watashi wa sensei desu. nihongo no sensei desu.', 'Yo soy profesor. Profesor de japonés.', '先生'],
          ['B', 'そうですか！よろしくお願いします。', 'sō desu ka! yoroshiku onegai shimasu.', '¡Anda! Encantada de conocerte.', 'よろしくお願いします'],
          ['A', 'こちらこそ、よろしくお願いします。', 'kochira koso, yoroshiku onegai shimasu.', 'Igualmente, encantado.', ''],
        ],
      },
      units: [
        {
          title: 'Saludos', icon: '👋',
          note: {
            text: 'El japonés cambia según con quién hablas. ございます hace la frase más educada: おはようございます a un profesor, おはよう a un amigo. すみません sirve para pedir perdón, para llamar a alguien y también para dar las gracias cuando alguien se molesta por ti.',
            ex: [['おはようございます', 'ohayō gozaimasu', 'Buenos días (educado)'], ['おはよう', 'ohayō', 'Buenos días (entre amigos)']],
          },
          items: [
            ['おはようございます', 'ohayō gozaimasu', 'Buenos días', '🌅'], ['こんにちは', 'konnichiwa', 'Hola / buenas tardes'],
            ['こんばんは', 'konbanwa', 'Buenas noches (al llegar)', '🌙'], ['おやすみなさい', 'oyasuminasai', 'Buenas noches (al irse a dormir)', '😴'],
            ['ありがとうございます', 'arigatō gozaimasu', 'Muchas gracias'], ['すみません', 'sumimasen', 'Perdone / disculpe'],
            ['さようなら', 'sayōnara', 'Adiós (para mucho tiempo)'], ['はい', 'hai', 'Sí'], ['いいえ', 'iie', 'No'], ['どうぞ', 'dōzo', 'Adelante / tome'],
          ],
          s: [['はい、|どうぞ', 'Sí, adelante'], ['ありがとう|ございます', 'Muchas gracias'], ['いいえ、|すみません', 'No, lo siento']],
        },
        {
          title: 'Presentarse: です', icon: '🙇',
          note: {
            text: 'A は B です = «A es B». は es la partícula de tema y se lee «wa». Con か al final, la frase se vuelve pregunta. わたしは se suele omitir si se entiende. さん va detrás del nombre de otros, nunca del tuyo.',
            ex: [['私は学生です', 'watashi wa gakusei desu', 'Soy estudiante'], ['田中さんは先生ですか', 'tanaka-san wa sensei desu ka', '¿El Sr. Tanaka es profesor?']],
          },
          items: [
            ['私', 'watashi', 'Yo', '🙋', '', 'わたし'], ['学生', 'gakusei', 'Estudiante', '🎒', '', 'がくせい'],
            ['先生', 'sensei', 'Profesor/a', '🧑‍🏫', '', 'せんせい'], ['日本人', 'nihonjin', 'Japonés/a (persona)', '🇯🇵', '', 'にほんじん'],
            ['スペイン人', 'supeinjin', 'Español/a (persona)', '🇪🇸', '', 'スペインじん'], ['名前', 'namae', 'Nombre', '🏷️', '', 'なまえ'],
            ['はじめまして', 'hajimemashite', 'Encantado/a (al conocer a alguien)'],
            ['よろしくお願いします', 'yoroshiku onegai shimasu', 'Encantado/a (cuento contigo)', '', '', 'よろしくおねがいします'],
            ['です', 'desu', 'Es / soy (forma educada)'], ['さん', 'san', 'Sr. / Sra. (tras el nombre de otro)'],
          ],
          s: [['私は|学生です', 'Soy estudiante'], ['先生|ですか', '¿Es usted profesor/a?'], ['私の|名前は|ルシアです', 'Me llamo Lucía'], ['田中さんは|日本人です', 'El Sr. Tanaka es japonés']],
        },
        {
          title: 'Esto, eso y aquello', icon: '☂️',
          note: {
            text: 'これ (esto, cerca de mí), それ (eso, cerca de ti) y あれ (aquello, lejos de los dos). Delante de un nombre cambian a この, その, あの. の une dos nombres como «de»: 私の本 = mi libro. Para negar です se dice じゃないです.',
            ex: [['これは何ですか', 'kore wa nan desu ka', '¿Qué es esto?'], ['それは私の傘じゃないです', 'sore wa watashi no kasa ja nai desu', 'Ese no es mi paraguas']],
          },
          items: [
            ['これ', 'kore', 'Esto'], ['それ', 'sore', 'Eso'], ['あれ', 'are', 'Aquello'], ['何', 'nani', '¿Qué?', '❓', '', 'なに'],
            ['本', 'hon', 'Libro', '📕', '', 'ほん'], ['傘', 'kasa', 'Paraguas', '☂️', '', 'かさ'], ['かばん', 'kaban', 'Bolso / mochila', '👜'],
            ['携帯', 'keitai', 'Móvil', '📱', '', 'けいたい'], ['の', 'no', 'De (posesión)'], ['じゃないです', 'ja nai desu', 'No es'],
          ],
          s: [['これは|何ですか', '¿Qué es esto?'], ['それは|私の|本です', 'Eso es mi libro'], ['あれは|傘|じゃないです', 'Aquello no es un paraguas']],
        },
        {
          title: 'Números del 1 al 10', icon: '🔢',
          note: {
            text: 'El 4 y el 7 tienen dos lecturas. Se prefieren よん y なな porque し suena como «muerte» (死). Los números se combinan como en chino: 十五 = 10 + 5, 二十 = 2 × 10.',
            ex: [['十五', 'jūgo', 'Quince'], ['二十', 'nijū', 'Veinte']],
          },
          items: [
            ['一', 'ichi', 'Uno', '', '', 'いち'], ['二', 'ni', 'Dos', '', '', 'に'], ['三', 'san', 'Tres', '', '', 'さん'],
            ['四', 'yon', 'Cuatro (también «shi»)', '', '', 'よん'], ['五', 'go', 'Cinco', '', '', 'ご'], ['六', 'roku', 'Seis', '', '', 'ろく'],
            ['七', 'nana', 'Siete (también «shichi»)', '', '', 'なな'], ['八', 'hachi', 'Ocho', '', '', 'はち'],
            ['九', 'kyū', 'Nueve (también «ku»)', '', '', 'きゅう'], ['十', 'jū', 'Diez', '', '', 'じゅう'],
          ],
          s: [['十|五', 'Quince'], ['三十|二', 'Treinta y dos']],
        },
        {
          title: 'En la tienda', icon: '🛍️',
          note: {
            text: 'Para pedir algo: cosa + を + ください («deme…, por favor»). を marca el objeto y se lee «o». Para preguntar el precio: いくらですか. Los precios se dicen en yenes (円).',
            ex: [['水をください', 'mizu o kudasai', 'Agua, por favor'], ['これはいくらですか', 'kore wa ikura desu ka', '¿Cuánto cuesta esto?']],
          },
          items: [
            ['ください', 'kudasai', 'Deme, por favor'], ['いくら', 'ikura', '¿Cuánto (cuesta)?'], ['円', 'en', 'Yen', '💴', '', 'えん'],
            ['水', 'mizu', 'Agua', '💧', '', 'みず'], ['お茶', 'ocha', 'Té verde', '🍵', '', 'おちゃ'], ['ジュース', 'jūsu', 'Zumo', '🧃'],
            ['ごはん', 'gohan', 'Arroz / comida', '🍚'], ['おいしい', 'oishii', 'Rico (sabroso)', '😋'],
            ['百', 'hyaku', 'Cien', '', '', 'ひゃく'], ['千', 'sen', 'Mil', '', '', 'せん'],
          ],
          s: [['水を|ください', 'Agua, por favor'], ['これは|いくらですか', '¿Cuánto cuesta esto?'], ['お茶を|ください', 'Un té, por favor'], ['このごはんは|おいしいです', 'Este arroz está rico']],
        },
      ],
    },
    {
      title: 'Verbos y vida diaria',
      cefr: 'A1',
      dialog: {
        title: 'El fin de semana', intro: 'Yui y Marcos hablan del fin de semana. Busca los verbos en pasado (-ました) y en pasado negativo (-ませんでした).',
        people: { A: 'Yui', B: 'Marcos' },
        lines: [
          ['A', 'マルコスさん、週末は何をしましたか。', 'marukosu-san, shūmatsu wa nani o shimashita ka.', 'Marcos, ¿qué hiciste el fin de semana?', 'しましたか'],
          ['B', '友達と京都へ行きました。', 'tomodachi to kyōto e ikimashita.', 'Fui a Kioto con un amigo.', '行きました'],
          ['A', 'いいですね！何を見ましたか。', 'ii desu ne! nani o mimashita ka.', '¡Qué bien! ¿Qué viste?', '見ました'],
          ['B', 'お寺を見ました。それから、抹茶を飲みました。', 'otera o mimashita. sorekara, matcha o nomimashita.', 'Vi templos. Después tomé matcha.', '飲みました'],
          ['A', '私は家にいました。テレビを見ました。', 'watashi wa ie ni imashita. terebi o mimashita.', 'Yo me quedé en casa. Vi la tele.', '家'],
          ['B', 'そうですか。明日は学校へ行きますか。', 'sō desu ka. ashita wa gakkō e ikimasu ka.', 'Ya veo. ¿Mañana vas a la escuela?', '明日'],
          ['A', 'はい、行きます。でも、宿題をしませんでした！', 'hai, ikimasu. demo, shukudai o shimasen deshita!', 'Sí, voy. ¡Pero no he hecho los deberes!', 'しませんでした'],
        ],
      },
      units: [
        {
          title: 'Verbos en -masu', icon: '🏃',
          note: {
            text: 'El verbo va siempre al final. La forma -ます es la educada y sirve para el presente y el futuro. を marca lo que se come, se ve, se compra…; へ (se lee «e») o に marcan adónde se va.',
            ex: [['すしを食べます', 'sushi o tabemasu', 'Como sushi'], ['明日、東京へ行きます', 'ashita, tōkyō e ikimasu', 'Mañana voy a Tokio']],
          },
          items: [
            ['行きます', 'ikimasu', 'Ir', '', '', 'いきます'], ['来ます', 'kimasu', 'Venir', '', '', 'きます'],
            ['帰ります', 'kaerimasu', 'Volver (a casa)', '🏠', '', 'かえります'], ['食べます', 'tabemasu', 'Comer', '🍴', '', 'たべます'],
            ['飲みます', 'nomimasu', 'Beber', '🥤', '', 'のみます'], ['見ます', 'mimasu', 'Ver / mirar', '👀', '', 'みます'],
            ['買います', 'kaimasu', 'Comprar', '🛍️', '', 'かいます'], ['します', 'shimasu', 'Hacer'],
            ['読みます', 'yomimasu', 'Leer', '📖', '', 'よみます'], ['起きます', 'okimasu', 'Levantarse', '⏰', '', 'おきます'],
          ],
          s: [['すしを|食べます', 'Como sushi'], ['学校へ|行きます', 'Voy a la escuela'], ['お茶を|飲みます', 'Bebo té'], ['テレビを|見ます', 'Veo la tele']],
        },
        {
          title: 'Negativo y pasado', icon: '⏪',
          note: {
            text: 'Cuatro terminaciones para todos los verbos: -ます (hago / haré), -ません (no hago), -ました (hice), -ませんでした (no hice). No hay futuro aparte: 明日行きます = «mañana voy / iré».',
            ex: [['食べます → 食べました', 'tabemasu → tabemashita', 'Como → comí'], ['行きません → 行きませんでした', 'ikimasen → ikimasen deshita', 'No voy → no fui']],
          },
          items: [
            ['食べません', 'tabemasen', 'No como', '', '', 'たべません'], ['食べました', 'tabemashita', 'Comí', '', '', 'たべました'],
            ['食べませんでした', 'tabemasen deshita', 'No comí', '', '', 'たべませんでした'], ['行きました', 'ikimashita', 'Fui', '', '', 'いきました'],
            ['昨日', 'kinō', 'Ayer', '', '', 'きのう'], ['今日', 'kyō', 'Hoy', '📅', '', 'きょう'], ['明日', 'ashita', 'Mañana', '🌅', '', 'あした'],
            ['毎日', 'mainichi', 'Todos los días', '', '', 'まいにち'], ['週末', 'shūmatsu', 'Fin de semana', '🎉', '', 'しゅうまつ'],
            ['宿題', 'shukudai', 'Deberes', '📝', '', 'しゅくだい'],
          ],
          s: [['昨日|すしを|食べました', 'Ayer comí sushi'], ['今日は|学校へ|行きません', 'Hoy no voy a la escuela'], ['週末は|何を|しましたか', '¿Qué hiciste el fin de semana?']],
        },
        {
          title: 'Lugares y partículas', icon: '📍',
          note: {
            text: 'で marca dónde ocurre una acción (レストランで食べます, como en un restaurante); に marca adónde vas o dónde está algo. ここ (aquí), そこ (ahí), あそこ (allí) y どこ (¿dónde?) siguen el mismo patrón que これ, それ, あれ.',
            ex: [['駅はどこですか', 'eki wa doko desu ka', '¿Dónde está la estación?'], ['家で本を読みます', 'ie de hon o yomimasu', 'Leo un libro en casa']],
          },
          items: [
            ['学校', 'gakkō', 'Escuela', '🏫', '', 'がっこう'], ['家', 'ie', 'Casa', '🏠', '', 'いえ'], ['駅', 'eki', 'Estación', '🚉', '', 'えき'],
            ['店', 'mise', 'Tienda', '🏪', '', 'みせ'], ['レストラン', 'resutoran', 'Restaurante', '🍽️'], ['病院', 'byōin', 'Hospital', '🏥', '', 'びょういん'],
            ['ここ', 'koko', 'Aquí'], ['そこ', 'soko', 'Ahí'], ['あそこ', 'asoko', 'Allí'], ['どこ', 'doko', '¿Dónde?'],
          ],
          s: [['トイレは|どこですか', '¿Dónde está el baño?'], ['駅は|あそこです', 'La estación está allí'], ['レストランで|食べます', 'Como en un restaurante'], ['家に|帰ります', 'Vuelvo a casa']],
        },
        {
          title: 'La familia', icon: '👪',
          note: {
            text: 'Hay dos palabras para cada familiar: una humilde para la tuya cuando hablas con otros (母, mi madre) y una respetuosa para la de los demás o para llamar a la tuya (お母さん). Es la idea de «dentro» (uchi) y «fuera» (soto) del grupo.',
            ex: [['母は先生です', 'haha wa sensei desu', 'Mi madre es profesora'], ['お母さんはお元気ですか', 'okāsan wa ogenki desu ka', '¿Cómo está su madre?']],
          },
          items: [
            ['家族', 'kazoku', 'Familia', '👪', '', 'かぞく'], ['母', 'haha', 'Mi madre', '', '', 'はは'], ['父', 'chichi', 'Mi padre', '', '', 'ちち'],
            ['お母さん', 'okāsan', 'Madre (de otro, o al llamarla)', '👩', '', 'おかあさん'], ['お父さん', 'otōsan', 'Padre (de otro, o al llamarlo)', '👨', '', 'おとうさん'],
            ['兄', 'ani', 'Mi hermano mayor', '', '', 'あに'], ['姉', 'ane', 'Mi hermana mayor', '', '', 'あね'],
            ['弟', 'otōto', 'Hermano menor', '👦', '', 'おとうと'], ['妹', 'imōto', 'Hermana menor', '👧', '', 'いもうと'], ['友達', 'tomodachi', 'Amigo/a', '🤝', '', 'ともだち'],
          ],
          s: [['私の|母は|先生です', 'Mi madre es profesora'], ['友達と|行きます', 'Voy con un amigo'], ['お母さんは|お元気ですか', '¿Cómo está su madre?']],
        },
      ],
    },
    {
      title: 'Describir y gustos',
      cefr: 'A1',
      dialog: {
        title: 'En el restaurante', intro: 'Sara entra en un restaurante de ramen. Fíjate en los adjetivos (辛い, おいしい) y en las frases de la mesa.',
        people: { A: 'El camarero', B: 'Sara' },
        lines: [
          ['A', 'いらっしゃいませ！何名様ですか。', 'irasshaimase! nanmei-sama desu ka.', '¡Bienvenida! ¿Cuántas personas son?', 'いらっしゃいませ'],
          ['B', '一人です。', 'hitori desu.', 'Una persona.', '一人'],
          ['A', 'こちらへどうぞ。メニューです。', 'kochira e dōzo. menyū desu.', 'Por aquí, por favor. Aquí tiene la carta.', 'どうぞ'],
          ['B', 'すみません、ラーメンは辛いですか。', 'sumimasen, rāmen wa karai desu ka.', 'Perdone, ¿el ramen pica?', '辛い'],
          ['A', 'いいえ、辛くないです。とてもおいしいですよ。', 'iie, karakunai desu. totemo oishii desu yo.', 'No, no pica. Está muy rico.', '辛くない'],
          ['B', 'じゃあ、ラーメンと水をください。', 'jā, rāmen to mizu o kudasai.', 'Entonces, un ramen y agua, por favor.', 'ください'],
          ['B', 'ごちそうさまでした。おいしかったです！', 'gochisōsama deshita. oishikatta desu!', 'Gracias por la comida. ¡Estaba buenísimo!', 'ごちそうさまでした'],
          ['A', 'ありがとうございました！', 'arigatō gozaimashita!', '¡Muchas gracias!', ''],
        ],
      },
      units: [
        {
          title: 'Adjetivos en -i', icon: '🌡️',
          note: {
            text: 'Muchos adjetivos acaban en い y se conjugan solos: 高い (caro) → 高くない (no es caro) → 高かった (era caro). Ojo con いい (bueno): su negativo es よくない.',
            ex: [['このかばんは高いです', 'kono kaban wa takai desu', 'Este bolso es caro'], ['今日は寒くないです', 'kyō wa samukunai desu', 'Hoy no hace frío']],
          },
          items: [
            ['大きい', 'ōkii', 'Grande', '', '', 'おおきい'], ['小さい', 'chiisai', 'Pequeño', '', '', 'ちいさい'], ['高い', 'takai', 'Caro / alto', '', '', 'たかい'],
            ['安い', 'yasui', 'Barato', '🏷️', '', 'やすい'], ['暑い', 'atsui', 'Caluroso (el tiempo)', '☀️', '', 'あつい'], ['寒い', 'samui', 'Frío (el tiempo)', '❄️', '', 'さむい'],
            ['新しい', 'atarashii', 'Nuevo', '', '', 'あたらしい'], ['古い', 'furui', 'Viejo (cosas)', '', '', 'ふるい'], ['いい', 'ii', 'Bueno', '👍'],
            ['辛い', 'karai', 'Picante', '🌶️', '', 'からい'],
          ],
          s: [['この|本は|高いです', 'Este libro es caro'], ['今日は|暑いです', 'Hoy hace calor'], ['このかばんは|安くないです', 'Este bolso no es barato']],
        },
        {
          title: 'Adjetivos en -na y gustos', icon: '✨',
          note: {
            text: 'Otros adjetivos llevan な delante de un nombre: 静かな町 (ciudad tranquila). Se niegan como los nombres: 静かじゃないです. きれい acaba en い pero es de este grupo. Para decir que algo te gusta: cosa + が + 好きです.',
            ex: [['京都はきれいな町です', 'kyōto wa kirei na machi desu', 'Kioto es una ciudad bonita'], ['私はねこが好きです', 'watashi wa neko ga suki desu', 'Me gustan los gatos']],
          },
          items: [
            ['きれい', 'kirei', 'Bonito / limpio', '🌸'], ['静か', 'shizuka', 'Tranquilo / silencioso', '🤫', '', 'しずか'],
            ['元気', 'genki', 'Con energía / con salud', '💪', '', 'げんき'], ['有名', 'yūmei', 'Famoso', '⭐', '', 'ゆうめい'],
            ['便利', 'benri', 'Práctico / cómodo', '', '', 'べんり'], ['好き', 'suki', 'Que gusta', '❤️', '', 'すき'],
            ['嫌い', 'kirai', 'Que no gusta', '', '', 'きらい'], ['上手', 'jōzu', 'Hábil (en algo)', '', '', 'じょうず'],
            ['大丈夫', 'daijōbu', 'Bien / no pasa nada', '👌', '', 'だいじょうぶ'], ['にぎやか', 'nigiyaka', 'Animado (lugar con gente)'],
          ],
          s: [['京都は|きれいな|町です', 'Kioto es una ciudad bonita'], ['私は|すしが|好きです', 'Me gusta el sushi'], ['日本語が|上手ですね', '¡Qué bien hablas japonés!'], ['大丈夫|ですか', '¿Estás bien?']],
        },
        {
          title: 'Comida y bebida', icon: '🍜',
          note: {
            text: 'Antes de comer se dice いただきます («lo recibo con humildad») y al terminar ごちそうさまでした («ha sido un festín»): agradecen la comida y a quien la ha preparado. お delante de algunas palabras (お茶, お酒) las hace más educadas.',
            ex: [['いただきます', 'itadakimasu', 'Que aproveche (antes de comer)'], ['お酒は飲みません', 'osake wa nomimasen', 'No bebo alcohol']],
          },
          items: [
            ['ラーメン', 'rāmen', 'Ramen', '🍜'], ['天ぷら', 'tenpura', 'Tempura', '🍤', '', 'てんぷら'], ['肉', 'niku', 'Carne', '🥩', '', 'にく'],
            ['魚', 'sakana', 'Pescado', '🐟', '', 'さかな'], ['野菜', 'yasai', 'Verdura', '🥬', '', 'やさい'], ['卵', 'tamago', 'Huevo', '🥚', '', 'たまご'],
            ['牛乳', 'gyūnyū', 'Leche', '🥛', '', 'ぎゅうにゅう'], ['お酒', 'osake', 'Alcohol / sake', '🍶', '', 'おさけ'],
            ['いただきます', 'itadakimasu', 'Que aproveche (antes de comer)'], ['ごちそうさまでした', 'gochisōsama deshita', 'Gracias por la comida (al acabar)'],
          ],
          s: [['肉は|食べません', 'No como carne'], ['卵と|野菜を|買います', 'Compro huevos y verdura'], ['お酒は|飲みません', 'No bebo alcohol']],
        },
        {
          title: 'Frases útiles', icon: '💬',
          note: { text: 'Frases para sobrevivir de viaje. ください pide algo con cortesía; con un verbo en -て (話して, 待って) pide que alguien haga algo: «hable…, por favor», «espere, por favor».' },
          items: [
            ['分かりません', 'wakarimasen', 'No entiendo', '', '', 'わかりません'],
            ['もう一度お願いします', 'mō ichido onegai shimasu', 'Otra vez, por favor', '🔁', '', 'もういちどおねがいします'],
            ['ゆっくり話してください', 'yukkuri hanashite kudasai', 'Hable despacio, por favor', '🐢', '', 'ゆっくりはなしてください'],
            ['英語を話せますか', 'eigo o hanasemasu ka', '¿Habla inglés?', '', '', 'えいごをはなせますか'],
            ['ちょっと待ってください', 'chotto matte kudasai', 'Espere un momento, por favor', '✋', '', 'ちょっとまってください'],
            ['いくらですか', 'ikura desu ka', '¿Cuánto cuesta?', '💴'],
            ['写真を撮ってもいいですか', 'shashin o totte mo ii desu ka', '¿Puedo hacer una foto?', '📷', '', 'しゃしんをとってもいいですか'],
            ['助けて', 'tasukete', '¡Socorro!', '🆘', '', 'たすけて'],
            ['日本語を勉強しています', 'nihongo o benkyō shite imasu', 'Estudio japonés', '📚', '', 'にほんごをべんきょうしています'],
          ],
          s: [['すみません、|分かりません', 'Perdone, no entiendo'], ['もう一度|お願いします', 'Otra vez, por favor'], ['ゆっくり|話して|ください', 'Hable despacio, por favor']],
        },
      ],
    },
  ],
  // Lecturas: la primera opción de cada pregunta es la correcta.
  readings: [
    {
      level: 1, title: 'Me presento', icon: '🙋',
      lines: [
        ['はじめまして。私はルシアです。', 'hajimemashite. watashi wa rushia desu.', 'Encantada. Soy Lucía.'],
        ['スペイン人です。', 'supeinjin desu.', 'Soy española.'],
        ['大学の学生です。', 'daigaku no gakusei desu.', 'Soy estudiante universitaria.'],
        ['これは私の本です。日本語の本です。', 'kore wa watashi no hon desu. nihongo no hon desu.', 'Esto es mi libro. Es un libro de japonés.'],
        ['あれは私の傘じゃないです。', 'are wa watashi no kasa ja nai desu.', 'Aquel no es mi paraguas.'],
        ['よろしくお願いします。', 'yoroshiku onegai shimasu.', 'Encantada de conoceros.'],
      ],
      questions: [
        ['¿De dónde es Lucía?', 'De España', 'De Japón', 'De México', 'De Corea'],
        ['¿Qué es Lucía?', 'Estudiante', 'Profesora', 'Camarera', 'Médica'],
        ['¿De qué es su libro?', 'De japonés', 'De inglés', 'De cocina', 'De historia'],
        ['¿Qué no es suyo?', 'El paraguas', 'El libro', 'El bolso', 'El móvil'],
      ],
    },
    {
      level: 2, title: 'Un día de Ken', icon: '🗓️',
      lines: [
        ['けんさんは毎日七時に起きます。', 'ken-san wa mainichi shichiji ni okimasu.', 'Ken se levanta todos los días a las siete.'],
        ['朝、パンを食べます。', 'asa, pan o tabemasu.', 'Por la mañana come pan.'],
        ['それから、コーヒーを飲みます。', 'sorekara, kōhī o nomimasu.', 'Después bebe café.'],
        ['八時に学校へ行きます。', 'hachiji ni gakkō e ikimasu.', 'A las ocho va a la escuela.'],
        ['昨日は友達とレストランで晩ごはんを食べました。', 'kinō wa tomodachi to resutoran de bangohan o tabemashita.', 'Ayer cenó en un restaurante con un amigo.'],
        ['でも、宿題をしませんでした。', 'demo, shukudai o shimasen deshita.', 'Pero no hizo los deberes.'],
        ['今日は家で宿題をします。', 'kyō wa ie de shukudai o shimasu.', 'Hoy hará los deberes en casa.'],
      ],
      questions: [
        ['¿A qué hora se levanta Ken?', 'A las siete', 'A las ocho', 'A las seis', 'A las nueve'],
        ['¿Qué desayuna?', 'Pan y café', 'Arroz y té', 'Sushi', 'Nada'],
        ['¿Con quién cenó ayer?', 'Con un amigo', 'Con su madre', 'Solo', 'Con su profesor'],
        ['¿Qué hará hoy en casa?', 'Los deberes', 'Ver la tele', 'Dormir', 'Cocinar'],
      ],
    },
    {
      level: 3, title: 'Un viaje a Kioto', icon: '⛩️',
      lines: [
        ['先週、京都へ行きました。', 'senshū, kyōto e ikimashita.', 'La semana pasada fui a Kioto.'],
        ['京都はきれいな町です。', 'kyōto wa kirei na machi desu.', 'Kioto es una ciudad bonita.'],
        ['お寺がたくさんあります。', 'otera ga takusan arimasu.', 'Hay muchos templos.'],
        ['天気はとてもよかったです。でも、暑かったです。', 'tenki wa totemo yokatta desu. demo, atsukatta desu.', 'Hizo muy buen tiempo. Pero hacía calor.'],
        ['レストランで天ぷらを食べました。とてもおいしかったです。', 'resutoran de tenpura o tabemashita. totemo oishikatta desu.', 'Comí tempura en un restaurante. Estaba muy rica.'],
        ['お店の人はとても親切でした。', 'omise no hito wa totemo shinsetsu deshita.', 'La gente de las tiendas fue muy amable.'],
        ['また行きたいです。', 'mata ikitai desu.', 'Quiero volver.'],
      ],
      questions: [
        ['¿Cuándo fue a Kioto?', 'La semana pasada', 'Ayer', 'El año pasado', 'Hoy'],
        ['¿Qué tiempo hizo?', 'Bueno, pero caluroso', 'Frío y lluvioso', 'Nevó', 'Hizo mucho viento'],
        ['¿Qué comió?', 'Tempura', 'Ramen', 'Sushi', 'Carne'],
        ['¿Cómo era la gente de las tiendas?', 'Muy amable', 'Antipática', 'Muy seria', 'Callada'],
      ],
    },
  ],
};

export default ja;
